import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Room {
  id: number;
  name: string;
  capacity: number;
  availableRooms: number;
  pricePerNight: number;
}

export interface Hotel {
  id: number;
  name: string;
  location: string;
  description: string;
  imageUrl: string;
  category: string;
  rating: number;
  rooms: Room[];
}

@Injectable({ providedIn: 'root' })
export class HotelService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/hotels';

  getHotels(): Observable<Hotel[]> {
    return this.http.get<Hotel[]>(this.baseUrl);
  }

  getHotel(id: number): Observable<Hotel> {
    return this.http.get<Hotel>(`${this.baseUrl}/${id}`);
  }
}
