import { Component, OnInit } from '@angular/core';
import { Bookings } from '../bookings';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bookingspage',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './bookingspage.html',
  styleUrl: './bookingspage.css'
})
export class Bookingspage implements OnInit {
  bookings: any[] = [];


  rooms = [
    { id: 1, name: 'Deluxe Room', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Executive Suite', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Presidential Suite', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80' }
  ];

  constructor(private bookingService: Bookings) { }

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings() {
    this.bookingService.myBookings().subscribe({
      next: (res) => (this.bookings = res),
      error: (err) => alert('Error: ' + err.error)
    });
  }

  cancelBooking(id: number) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.bookingService.cancel(id).subscribe({
        next: () => {
          alert('Booking cancelled');
          this.loadBookings();
        },
        error: (err) => alert('Error: ' + err.error)
      });
    }
  }
  checkIn(id: number) {
    this.bookingService.checkIn(id).subscribe({
      next: () => {
        alert("Successfully checked in!");
        this.loadBookings();
      },
      error: (err) => {
        console.error("Error checking in:", err);
        alert(err.error || "Booking is not ready for checkin");
      }
    });
  }
  checkOut(id: number) {
    this.bookingService.checkOut(id).subscribe({
      next: () => {
        alert("Successfully checked out!");
        this.loadBookings();
      },
      error: (err) => {
        console.error("Error checking out:", err);
        alert("Error while checking out");
      }
    });
  }


  getRoomName(roomId: number): string {
    return this.rooms.find(r => r.id === roomId)?.name || 'Standard Room';
  }

  getRoomImage(roomId: number): string {
    return this.rooms.find(r => r.id === roomId)?.image || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80';
  }
}
