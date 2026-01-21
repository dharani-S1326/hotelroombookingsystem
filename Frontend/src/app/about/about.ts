import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  constructor(private router: Router) { }


  exploreRooms() {
    this.router.navigate(['/rooms']);
  }
  goToLogin() {
    this.router.navigate(['/login']);
  }

}
