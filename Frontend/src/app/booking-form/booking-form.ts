import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Bookings } from '../bookings';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-form.html',
  styleUrl: './booking-form.css'
})
export class BookingForm {
  @Input() room: any;

  checkIn: string = '';
  checkOut: string = '';

  constructor(private bookingService: Bookings,private router:Router) {}

 confirmBooking() {
  if (!this.checkIn || !this.checkOut) {
    alert("Please select check-in and check-out dates.");
    return;
  }

this.bookingService.createBooking(
  this.room.id,
  this.checkIn,
  this.checkOut
).subscribe({
  next: () => {
    alert("Booking confirmed! 🎉");
    
    const modal = (window as any).bootstrap.Modal.getInstance(
      document.getElementById('bookingFormModal')
    );
    modal.hide();

    
    this.router.navigate(['/bookings']);
  },
  error: (err) => alert("Error: " + err.error)
});


}}
