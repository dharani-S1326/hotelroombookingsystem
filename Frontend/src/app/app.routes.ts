import { Routes } from '@angular/router';
import { Register } from './register/register';
import { Rooms } from './rooms/rooms';
import { Bookingspage } from './bookingspage/bookingspage';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { AuthGuard } from './auth-guard';
import { RoleGuard } from './role-guard';
import { Login } from './login/login';
import { About } from './about/about';
import { Receipt } from './receipt/receipt';
import { CustomerScheduler } from './customer-scheduler/customer-scheduler';

export const routes: Routes = [
  {path: 'about', component: About },
  {path: 'login', component: Login },
    { path: 'register', component: Register },
  { path: 'rooms', component: Rooms },
  { path: 'receipt', component: Receipt },

  
  {path: 'admin-dashboard', component: AdminDashboard },
  { path: 'bookings', component: Bookingspage, canActivate: [AuthGuard, RoleGuard], data: { roles: ['Customer'] } },
   { path: 'admin', component: AdminDashboard, canActivate: [AuthGuard, RoleGuard], data: { roles: ['Admin', 'Receptionist'] } },
   {
    path: 'scheduler',
    component: CustomerScheduler,
    canActivate: [AuthGuard], // optional: block unauthorized users
    data: { roles: ['Customer'] } // 👈 only customers should access
  },
  { path: '', redirectTo: 'about', pathMatch: 'full' },


  { path: '**', redirectTo: 'about' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }