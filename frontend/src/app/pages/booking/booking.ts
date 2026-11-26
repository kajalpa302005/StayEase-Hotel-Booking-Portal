import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Hotel, HotelService, Room } from '../../services/hotel.service';
import { AuthService } from '../../services/auth.service';
import { BookingService } from '../../services/booking.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking {
  private route = inject(ActivatedRoute);
  private hotelService = inject(HotelService);
  private auth = inject(AuthService);
  private bookingService = inject(BookingService);
  hotel?: Hotel;
  room?: Room;
  guestName = '';
  guestEmail = '';
  phone = '';
  checkIn = '';
  checkOut = '';
  guests = 1;
  roomCount = 1;
  paymentMethod = 'CASH_ON_ARRIVAL';
  errorMessage = '';
  loading = false;
  confirmation: any = null;

  ngOnInit() {
    const hotelId = Number(this.route.snapshot.paramMap.get('id'));
    const roomId = Number(this.route.snapshot.queryParamMap.get('roomId'));
    const user = this.auth.getUser();
    if (user) { this.guestName = user.name; this.guestEmail = user.email; this.phone = user.phone || ''; }
    this.hotelService.getHotel(hotelId).subscribe(hotel => {
      this.hotel = hotel;
      this.room = hotel.rooms.find(r => r.id === roomId) || hotel.rooms[0];
    });
  }

  get nights() {
    if (!this.checkIn || !this.checkOut) return 0;
    const start = new Date(this.checkIn);
    const end = new Date(this.checkOut);
    return Math.max(0, Math.ceil((end.getTime() - start.getTime()) / 86400000));
  }
  get total() {
    if (!this.room) return 0;
    return this.room.pricePerNight * this.roomCount * this.nights * 1.12;
  }

  submit() {
    this.errorMessage = '';
    if (!this.hotel || !this.room) return;
    if (!this.guestName || !this.guestEmail || !this.phone || !this.checkIn || !this.checkOut) {
      this.errorMessage = 'Please complete all booking details.';
      return;
    }
    if (this.nights < 1) { this.errorMessage = 'Check-out must be after check-in.'; return; }
    if (this.guests > (this.room.capacity * this.roomCount)) { this.errorMessage = 'Guest capacity exceeded.'; return; }
    const user = this.auth.getUser();
    if (!user) return;
    this.loading = true;
    this.bookingService.create({
      hotelId: this.hotel.id, roomId: this.room.id, userId: user.id,
      guestName: this.guestName, guestEmail: this.guestEmail, phone: this.phone,
      checkIn: this.checkIn, checkOut: this.checkOut, guests: this.guests,
      roomCount: this.roomCount, paymentMethod: this.paymentMethod
    }).subscribe({
      next: booking => { this.loading = false; this.confirmation = booking; },
      error: error => { this.loading = false; this.errorMessage = error.error?.message || 'Unable to create booking.'; }
    });
  }
}
