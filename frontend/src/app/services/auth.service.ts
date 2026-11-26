import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface AppUser {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/auth';

  login(email: string, password: string): Observable<AppUser> {
    return this.http.post<AppUser>(`${this.baseUrl}/login`, { email, password }).pipe(
      tap(user => localStorage.setItem('stayease_user', JSON.stringify(user)))
    );
  }

  register(payload: { name: string; email: string; phone: string; password: string; role: string }): Observable<AppUser> {
    return this.http.post<AppUser>(`${this.baseUrl}/register`, payload);
  }

  getUser(): AppUser | null {
    const value = localStorage.getItem('stayease_user');
    return value ? JSON.parse(value) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }

  logout(): void {
    localStorage.removeItem('stayease_user');
  }
}
