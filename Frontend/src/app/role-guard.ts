import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { Authservice } from './authservice';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private auth: Authservice, private router: Router) {}
  canActivate(route: ActivatedRouteSnapshot): boolean {
    const roles = route.data['roles'] as string[] | undefined;
    if (!roles || roles.length === 0) return true;
    const role = this.auth.getUserRole();
    if (role && roles.includes(role)) return true;
    this.router.navigate(['/']);
    return false;
  }
}
