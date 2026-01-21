import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RoomService, Room } from '../room';
import { Bookings } from '../bookings';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rooms.html',
  styleUrls: ['./rooms.css']
})
export class Rooms implements OnInit {
  rooms: Room[] = [];
  isLoading = false;
  loading= false;

  // search filters
  checkIn: string = '';
  checkOut: string = '';
  selectedType: string = '';

  selectedRoom: Room | null = null;

  constructor(private roomService: RoomService, private bookingService: Bookings, private router:Router) {}

  ngOnInit(): void {
    
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    this.checkIn = today;
    this.checkOut = tomorrow;

    this.searchRooms();
  }

  searchRooms(): void {
    if (!this.checkIn || !this.checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }

    this.isLoading = true;
    this.roomService.getAvailableRooms(this.checkIn, this.checkOut, this.selectedType).subscribe({
      next: (data) => {
        this.rooms = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Error fetching rooms:", err);
        this.isLoading = false;
      }
    });
  }

  bookRoom(roomId: number): void {
    if (!this.checkIn || !this.checkOut) {
      alert("Please select check-in and check-out dates before booking!");
      return;
    }

    this.bookingService.createBooking(roomId, this.checkIn, this.checkOut).subscribe({
  next: (res) => {
    console.log('Booking created successfully:', res);
    alert('Booking created!');
     this.router.navigate(['/receipt'], { queryParams: { data: JSON.stringify(res) } });
  },
  error: (err) => {
    console.error('Error creating booking:', err.error || err);
    alert('Booking failed: ' + (err.error?.title || 'Unknown error'));
  }
});}

  openRoomDetails(room: Room): void {
    this.selectedRoom = room;
    console.log('Opening room details:', room);
  }
}
