package com.stayease.backend.controller;

import com.stayease.backend.entity.*;
import com.stayease.backend.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingRepository bookingRepository;
    private final HotelRepository hotelRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final PaymentRepository paymentRepository;

    public BookingController(BookingRepository bookingRepository, HotelRepository hotelRepository,
                             RoomRepository roomRepository, UserRepository userRepository,
                             PaymentRepository paymentRepository) {
        this.bookingRepository = bookingRepository;
        this.hotelRepository = hotelRepository;
        this.roomRepository = roomRepository;
        this.userRepository = userRepository;
        this.paymentRepository = paymentRepository;
    }

    @PostMapping
    @Transactional
    public ResponseEntity<?> create(@RequestBody Map<String, Object> request) {
        try {
            Long hotelId = Long.valueOf(request.get("hotelId").toString());
            Long roomId = Long.valueOf(request.get("roomId").toString());
            Long userId = Long.valueOf(request.get("userId").toString());
            Hotel hotel = hotelRepository.findById(hotelId).orElseThrow();
            Room room = roomRepository.findById(roomId).orElseThrow();
            User user = userRepository.findById(userId).orElseThrow();

            LocalDate checkIn = LocalDate.parse(request.get("checkIn").toString());
            LocalDate checkOut = LocalDate.parse(request.get("checkOut").toString());
            int guests = Integer.parseInt(request.get("guests").toString());
            int roomCount = Integer.parseInt(request.get("roomCount").toString());
            if (!checkOut.isAfter(checkIn)) throw new IllegalArgumentException("Check-out must be after check-in");
            if (guests < 1 || roomCount < 1) throw new IllegalArgumentException("Invalid guest or room count");
            if (room.getAvailableRooms() < roomCount) throw new IllegalArgumentException("Selected rooms are not available");
            if (guests > room.getCapacity() * roomCount) throw new IllegalArgumentException("Guest capacity exceeded");

            long nights = ChronoUnit.DAYS.between(checkIn, checkOut);
            double roomCost = room.getPricePerNight() * roomCount * nights;
            double total = roomCost * 1.12;

            Booking booking = new Booking();
            booking.setReference("SE-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
            booking.setUser(user);
            booking.setHotel(hotel);
            booking.setRoom(room);
            booking.setGuestName(request.get("guestName").toString());
            booking.setGuestEmail(request.get("guestEmail").toString());
            booking.setPhone(request.get("phone").toString());
            booking.setCheckIn(checkIn);
            booking.setCheckOut(checkOut);
            booking.setGuests(guests);
            booking.setRoomCount(roomCount);
            booking.setTotalAmount(total);
            String paymentMethod = request.getOrDefault("paymentMethod", "CASH_ON_ARRIVAL").toString();
            booking.setPaymentStatus("CASH_ON_ARRIVAL".equals(paymentMethod) ? "PENDING" : "SIMULATED");

            room.setAvailableRooms(room.getAvailableRooms() - roomCount);
            roomRepository.save(room);
            Booking saved = bookingRepository.save(booking);

            Payment payment = new Payment();
            payment.setBooking(saved);
            payment.setAmount(total);
            payment.setMethod(paymentMethod);
            payment.setStatus("CASH_ON_ARRIVAL".equals(paymentMethod) ? "PENDING" : "SIMULATED");
            paymentRepository.save(payment);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Unable to create booking"));
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> forUser(@PathVariable Long userId) {
        if (userRepository.findById(userId).isEmpty()) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(bookingRepository.findByUserIdOrderByCreatedAtDesc(userId));
    }

    @PatchMapping("/{id}/cancel")
    @Transactional
    public ResponseEntity<?> cancel(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        Long userId = Long.valueOf(request.get("userId").toString());
        Booking booking = bookingRepository.findById(id).orElseThrow();
        if (!booking.getUser().getId().equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "You cannot cancel another user's booking"));
        }
        if ("CANCELLED".equals(booking.getStatus())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Booking is already cancelled"));
        }
        booking.setStatus("CANCELLED");
        booking.setCancellationReason(request.getOrDefault("reason", "Cancelled by guest").toString());
        Room room = booking.getRoom();
        room.setAvailableRooms(room.getAvailableRooms() + booking.getRoomCount());
        roomRepository.save(room);
        return ResponseEntity.ok(bookingRepository.save(booking));
    }
}
