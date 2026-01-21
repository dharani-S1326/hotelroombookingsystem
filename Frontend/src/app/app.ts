import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { FullCalendarModule } from '@fullcalendar/angular';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, FullCalendarModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],

})
export class App {
  protected readonly title = signal('my-hotel-booking-system');
}
