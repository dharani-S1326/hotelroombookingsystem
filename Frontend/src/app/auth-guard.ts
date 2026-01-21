import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Authservice } from './authservice';
import { ActivatedRouteSnapshot } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: Authservice, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
  
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    
    const expectedRoles = route.data?.['roles'];
    const userRole = this.auth.getUserRole();

    if (expectedRoles && !expectedRoles.includes(userRole)) {
      this.router.navigate(['/about']); 
      return false;
    }

    return true;
  }
  }

