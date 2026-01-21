import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RoomService } from '../room';
import { Room } from '../room';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-admin-rooms',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-rooms.html',
  styleUrls: ['./admin-rooms.css']
})
export class AdminRooms implements OnInit {
   rooms: Room[] = [];
  showAddForm = false;
  isLoading = false;

  
  newRoom: Omit<Room, 'id'> = {
  name: '',
  description: '',
  type: 'Standard', 
  pricePerNight: 0,   
  isAvailable: true
};

  constructor(private roomService: RoomService,private toastr:ToastrService) {}

  ngOnInit(): void {
    this.loadRooms();
  }

  loadRooms(): void {
    this.isLoading = true;
    this.roomService.getAllRooms().subscribe({
      next: (rooms: Room[]) => {
        this.rooms = rooms;
        this.isLoading = false;
        this.toastr.success('Rooms loaded successfully', 'Success', {
          timeOut: 3000,
          progressBar: true
        });
      },
      error: (err: any) => {
        console.error('Failed to load rooms:', err);
        this.isLoading = false;
       this.toastr.error('Failed to load rooms. Please try again.', 'Error', {
          timeOut: 5000,
          progressBar: true
        });
      }
    });
  }

  addRoom() {
    if (!this.validateRoom()) return;

    this.isLoading = true;
    this.roomService.createRoom(this.newRoom).subscribe({
      next: () => {
        this.toastr.success('Room added successfully!', 'Success', {
          timeOut: 3000,
          progressBar: true
        });
        this.loadRooms();
        this.resetForm();
      },
      error: (err) => {
        console.error('Error adding room:', err);
        this.isLoading = false;
        this.toastr.error('Failed to add room. Please try again.', 'Error', {
          timeOut: 5000,
          progressBar: true
        });
      }
    });
  }


deleteRoom(id: number): void {
    if (confirm('Are you sure you want to delete this room?')) {
      this.isLoading = true;
      this.roomService.deleteRoom(id).subscribe({
        next: () => {
          this.toastr.success('Room deleted successfully!', 'Success', {
            timeOut: 3000,
            progressBar: true
          });
          this.loadRooms();
        },
        error: (err: any) => {
          console.error('Error deleting room:', err);
          this.isLoading = false;
          this.toastr.error('Failed to delete room. Please try again.', 'Error', {
            timeOut: 5000,
            progressBar: true
          });
        }
      });
    }
  }

   private validateRoom(): boolean {
    if (!this.newRoom.name.trim()) {
      this.toastr.warning('Room name is required', 'Warning', {
        timeOut: 4000,
        progressBar: true
      });
      return false;
    }
    if (this.newRoom.pricePerNight <= 0) {
      this.toastr.warning('Price per night must be greater than 0', 'Warning', {
        timeOut: 4000,
        progressBar: true
      });
      return false;
    }
    return true;
  }

  private resetForm(): void {
  this.newRoom = {
  name: '',
  description: '',
  type: 'Standard', 
  pricePerNight: 0,   
  isAvailable: true
};

    this.showAddForm = false;
  }
}
