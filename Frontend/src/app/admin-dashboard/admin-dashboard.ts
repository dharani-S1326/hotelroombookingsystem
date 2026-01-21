import { Component } from '@angular/core';
import { AdminBookings } from '../admin-bookings/admin-bookings';
import { AdminRooms } from '../admin-rooms/admin-rooms';
@Component({
  selector: 'app-admin-dashboard',
  standalone: true, 
  imports: [AdminBookings, AdminRooms],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

}
