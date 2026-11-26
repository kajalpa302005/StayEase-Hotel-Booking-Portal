
package com.stayease.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Welcome to StayEase Hotel Booking Portal! Backend is running successfully.";
    }

    @GetMapping("/api/health")
    public String health() {
        return "StayEase API is working!";
    }
}
