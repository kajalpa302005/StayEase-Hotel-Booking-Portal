import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);
  name = '';
  email = '';
  phone = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  successMessage = '';
  loading = false;

  register() {
    this.errorMessage = '';
    this.successMessage = '';
    if (!this.name || !this.email || !this.phone || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please complete all required fields.';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      this.errorMessage = 'Enter a valid email address.';
      return;
    }
    if (!/^[0-9+\s()-]{8,15}$/.test(this.phone)) {
      this.errorMessage = 'Enter a valid phone number.';
      return;
    }
    if (this.password.length < 8) {
      this.errorMessage = 'Password must be at least 8 characters.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }
    this.loading = true;
    this.auth.register({
      name: this.name.trim(),
      email: this.email.trim(),
      phone: this.phone.trim(),
      password: this.password,
      role: 'USER'
    }).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Account created successfully.';
        setTimeout(() => this.router.navigate(['/login']), 700);
      },
      error: error => {
        this.loading = false;
        this.errorMessage = typeof error.error === 'string' ? error.error : 'Registration failed.';
      }
    });
  }
}
