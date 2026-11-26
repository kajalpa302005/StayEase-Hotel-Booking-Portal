import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Hotel, HotelService } from '../../services/hotel.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hotel-details.html',
  styleUrl: './hotel-details.css'
})
export class HotelDetails {
  private route = inject(ActivatedRoute);
  private hotelService = inject(HotelService);
  hotel?: Hotel;
  loading = true;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.hotelService.getHotel(id).subscribe({
      next: hotel => { this.hotel = hotel; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
