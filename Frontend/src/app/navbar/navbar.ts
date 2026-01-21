import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Authservice, AuthUser } from '../authservice';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar implements OnInit, OnDestroy {
  isLoggedIn = false;
  role: AuthUser['role'] | '' = '';
  userName = '';
  sub?: Subscription;

  constructor(public auth: Authservice) {}

  ngOnInit(): void {
    this.sub = this.auth.user$.subscribe(u => {
      this.isLoggedIn = !!u;
      this.role = (u?.role as any) || '';
      this.userName = u?.name || (u?.email ?? '');
    });
  }

  logout() {
    this.auth.logout();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
