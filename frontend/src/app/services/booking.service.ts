import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Booking {
  id: number;
  reference: string;
  hotel: { id: number; name: string; location: string; imageUrl: string };
  room: { id: number; name: string; pricePerNight: number };
  guestName: string;
  guestEmail: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomCount: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
  cancellationReason?: string;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/bookings';

  create(payload: any): Observable<Booking> {
    return this.http.post<Booking>(this.baseUrl, payload);
  }

  getUserBookings(userId: number): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.baseUrl}/user/${userId}`);
  }

  cancel(bookingId: number, userId: number, reason: string): Observable<Booking> {
    return this.http.patch<Booking>(`${this.baseUrl}/${bookingId}/cancel`, { userId, reason });
  }
}
