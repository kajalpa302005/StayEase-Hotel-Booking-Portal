package com.stayease.backend.config;

import com.stayease.backend.entity.Hotel;
import com.stayease.backend.entity.Room;
import com.stayease.backend.repository.HotelRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seedHotels(HotelRepository hotelRepository) {
        return args -> {
            if (hotelRepository.count() > 0) return;

            Hotel grand = hotel("The Grand Palace", "Mumbai, India",
                    "A landmark luxury hotel with elegant rooms and exceptional city views.",
                    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900", "Luxury", 4.9);
            addRoom(grand, "Presidential Suite", 4, 6, 5499.0);
            addRoom(grand, "Deluxe Room", 2, 12, 3499.0);

            Hotel ocean = hotel("Ocean View Resort", "Goa, India",
                    "A serene beachfront resort with pools, dining and sunset views.",
                    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900", "Resort", 4.8);
            addRoom(ocean, "Ocean Suite", 4, 5, 4299.0);
            addRoom(ocean, "Garden Room", 2, 10, 2799.0);

            Hotel royal = hotel("Royal Comfort Inn", "Jaipur, India",
                    "Warm hospitality, royal interiors and convenient access to the old city.",
                    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900", "Boutique", 4.6);
            addRoom(royal, "Royal Suite", 3, 4, 2999.0);
            addRoom(royal, "Comfort Room", 2, 15, 1899.0);

            hotelRepository.save(grand);
            hotelRepository.save(ocean);
            hotelRepository.save(royal);
        };
    }

    private Hotel hotel(String name, String location, String description, String image, String category, double rating) {
        Hotel hotel = new Hotel();
        hotel.setName(name);
        hotel.setLocation(location);
        hotel.setDescription(description);
        hotel.setImageUrl(image);
        hotel.setCategory(category);
        hotel.setRating(rating);
        return hotel;
    }

    private void addRoom(Hotel hotel, String name, int capacity, int available, double price) {
        Room room = new Room();
        room.setName(name);
        room.setCapacity(capacity);
        room.setAvailableRooms(available);
        room.setPricePerNight(price);
        room.setHotel(hotel);
        hotel.getRooms().add(room);
    }
}
