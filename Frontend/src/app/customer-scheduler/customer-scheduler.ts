import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Authservice } from '../authservice';
import { Bookings } from '../bookings';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { FullCalendarModule} from '@fullcalendar/angular';
import { CalendarOptions } from '@fullcalendar/core';




@Component({
  selector: 'app-customer-scheduler',
  standalone: true, 
  imports: [FullCalendarModule],
  templateUrl: './customer-scheduler.html',
  styleUrl: './customer-scheduler.css'
})
export class CustomerScheduler implements OnInit {
   calendarOptions: CalendarOptions = {
     plugins: [dayGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    events: [],
    eventClassNames: (arg) => [arg.event.extendedProps['status']],
  };

  constructor(
    private bookingService: Bookings,
    private auth: Authservice
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

loadBookings() {
  this.bookingService.myBookings().subscribe({
    next: (bookings: any[]) => {
      console.log("Bookings from API:", bookings);

      const events = bookings.map(b => ({
        title: `${b.room?.name || 'Room'} (${b.status})`,
        start: new Date(b.checkInDate).toISOString(),
        end: new Date(b.checkOutDate).toISOString(),
        color: b.status === 'Cancelled' ? 'red' :
               b.status === 'CheckedIn' ? 'blue' :
               b.status === 'Confirmed' ? 'green' : 'gray'
      }));

      console.log("Events for calendar:", events);

      this.calendarOptions = {
        ...this.calendarOptions,
        events: events
      };
    },
    error: (err) => {
      console.error("Failed to fetch bookings", err);
    }
  });
}

}