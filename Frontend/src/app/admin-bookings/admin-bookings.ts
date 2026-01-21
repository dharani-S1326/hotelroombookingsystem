import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Bookings } from '../bookings';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-admin-bookings',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-bookings.html',
  styleUrl: './admin-bookings.css'
})
export class AdminBookings implements OnInit {
  bookings: any[] = [];

  constructor(private bookingService: Bookings, private toastr: ToastrService) { }

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings() {
    this.bookingService.getActive().subscribe({
      next: (res) => {
        this.bookings = res;
        this.toastr.success('Bookings loaded successfully', 'Success', {
          timeOut: 3000,
          progressBar: true
        });
      },
      error: (err) => {
        console.error('Error loading bookings:', err);
        this.toastr.error('Failed to load bookings. Please try again.', 'Error', {
          timeOut: 5000,
          progressBar: true
        });
      }
    });
  }

  checkIn(id: number) {
    this.bookingService.checkIn(id).subscribe({
      next: () => {
        this.toastr.success('Guest checked in successfully!', 'Success', {
          timeOut: 3000,
          progressBar: true
        });
        this.loadBookings();
      },
      error: (err) => {
        console.error('Error checking in:', err);
        this.toastr.error('Failed to check in guest. Please try again.', 'Error', {
          timeOut: 5000,
          progressBar: true
        });
      }
    });
  }

  checkOut(id: number) {
    this.bookingService.checkOut(id).subscribe({
      next: () => {
        this.toastr.success('Guest checked out successfully!', 'Success', {
          timeOut: 3000,
          progressBar: true
        });
        this.loadBookings();
      },
      error: (err) => {
        console.error('Error checking out:', err);
        this.toastr.error('Failed to check out guest. Please try again.', 'Error', {
          timeOut: 5000,
          progressBar: true
        });
      }
    });
  }

}
