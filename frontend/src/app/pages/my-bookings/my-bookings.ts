import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Booking, BookingService } from '../../services/booking.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './my-bookings.html',
  styleUrl: './my-bookings.css'
})
export class MyBookings {
  private auth = inject(AuthService);
  private bookingService = inject(BookingService);
  bookings: Booking[] = [];
  selected?: Booking;
  reason = '';
  errorMessage = '';
  ngOnInit() {
    const user = this.auth.getUser();
    if (user) this.bookingService.getUserBookings(user.id).subscribe(value => this.bookings = value);
  }
  cancel() {
    const user = this.auth.getUser();
    if (!this.selected || !user) return;
    this.bookingService.cancel(this.selected.id, user.id, this.reason || 'Cancelled by guest').subscribe({
      next: updated => { this.bookings = this.bookings.map(b => b.id === updated.id ? updated : b); this.selected = undefined; },
      error: error => { this.errorMessage = error.error?.message || 'Unable to cancel booking.'; }
    });
  }
}
