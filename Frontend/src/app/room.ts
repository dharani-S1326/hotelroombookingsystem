import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Room {
  id: number;
  name: string;
  description: string;
  type: 'Standard' | 'Deluxe' | 'Suite';
  amenities?: string[];
  image?: string;           
  pricePerNight: number;
  isAvailable: boolean;
}
  
@Injectable({
  providedIn: 'root'
})
export class RoomService {
  private apiUrl = 'http://localhost:5000/api/Rooms';

  constructor(private http: HttpClient) {}

  getAllRooms(): Observable<Room[]> {
    return this.http.get<Room[]>(this.apiUrl);
  }

  createRoom(room: Omit<Room, 'id'>): Observable<Room> {
    return this.http.post<Room>(this.apiUrl, room);
  }

  deleteRoom(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  getAvailableRooms(checkIn: string, checkOut: string, type?: string): Observable<Room[]> {
  let params: any = { checkIn, checkOut };
  if (type) params.type = type;

  return this.http.get<Room[]>('http://localhost:5000/api/Rooms/search', { params });
}

}
