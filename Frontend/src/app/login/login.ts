import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Authservice } from '../authservice';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  loading = false;

  constructor(private auth: Authservice, private router: Router, private toastr: ToastrService) { }

  onSubmit() {
    if (!this.email || !this.password) return;
    this.loading = true;
    this.auth.login(this.email, this.password).subscribe({
      next: res => {
        this.auth.saveToken(res.token);
        this.toastr.success('Login successful!', 'Success');
        this.router.navigate(['/rooms']);

      },
      error: (err) => {
        this.toastr.error('Invalid credentials. Please try again.', 'err');
      }
    });
  }

}
