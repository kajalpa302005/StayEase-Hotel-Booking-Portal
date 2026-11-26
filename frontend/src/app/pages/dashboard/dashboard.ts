import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Booking, BookingService } from '../../services/booking.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private auth = inject(AuthService);
  private bookingService = inject(BookingService);
  private router = inject(Router);
  user = this.auth.getUser();
  bookings: Booking[] = [];
  logout() { this.auth.logout(); this.router.navigate(['/']); }
  ngOnInit() {
    if (this.user) this.bookingService.getUserBookings(this.user.id).subscribe(value => this.bookings = value);
  }
  get upcoming() { return this.bookings.filter(b => b.status !== 'CANCELLED' && new Date(b.checkOut) >= new Date()); }
  get cancelled() { return this.bookings.filter(b => b.status === 'CANCELLED'); }
}
