import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Bookings {
  private apiUrl = 'http://localhost:5000/api/Bookings';

  constructor(private http: HttpClient) {}

createBooking(roomId: number, checkIn: string, checkOut: string) {
  return this.http.post<any>(this.apiUrl, {
    roomId,
    checkIn,
    checkOut
  });
}





  myBookings(): Observable<any> {
    return this.http.get(`${this.apiUrl}/my`);
  }
getBookingsByUser(userId: number) {
  return this.http.get<any[]>(`${this.apiUrl}/user/${userId}`);
}


  cancel(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/cancel/${id}`, {});
  }

  getActive(): Observable<any> {
    return this.http.get(`${this.apiUrl}/active`);
  }
  checkIn(id: number) {
  return this.http.put(`${this.apiUrl}/checkin/${id}`, {});
}

checkOut(id: number) {
  return this.http.put(`${this.apiUrl}/checkout/${id}`, {});
}

  
}
