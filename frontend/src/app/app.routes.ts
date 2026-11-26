
import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Hotels } from './pages/hotels/hotels';
import { HotelDetails } from './pages/hotel-details/hotel-details';
import { Booking } from './pages/booking/booking';
import { Dashboard } from './pages/dashboard/dashboard';
import { MyBookings } from './pages/my-bookings/my-bookings';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'hotels', component: Hotels },
  { path: 'hotels/:id', component: HotelDetails },
  { path: 'booking/:id', component: Booking, canActivate: [authGuard] },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'my-bookings', component: MyBookings, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
