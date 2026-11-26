import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Hotel, HotelService } from '../../services/hotel.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './hotels.html',
  styleUrl: './hotels.css'
})
export class Hotels {
  private hotelService = inject(HotelService);
  hotels: Hotel[] = [];
  filtered: Hotel[] = [];
  destination = '';
  maxPrice = 6000;
  loading = true;

  ngOnInit() {
    this.hotelService.getHotels().subscribe({
      next: hotels => { this.hotels = hotels; this.filtered = hotels; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  applyFilters() {
    const term = this.destination.toLowerCase();
    this.filtered = this.hotels.filter(h =>
      (!term || h.name.toLowerCase().includes(term) || h.location.toLowerCase().includes(term)) &&
      (!h.rooms?.length || Math.min(...h.rooms.map(r => r.pricePerNight)) <= this.maxPrice)
    );
  }
}
