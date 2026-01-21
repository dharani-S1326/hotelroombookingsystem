import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Authservice } from '../authservice';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  registerForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private authService: Authservice,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      passwordHash: ['', [Validators.required, Validators.minLength(6)]],

    });
  }

  onSubmit() {
    if (this.registerForm.invalid || this.isSubmitting) return;

    this.isSubmitting = true;
    const formData = this.registerForm.value;


    const payload = {
      name: formData.name,
      email: formData.email,
      passwordHash: formData.passwordHash,
      role: formData.role
    };

    this.authService.register(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.toastr.success('Registration successful! Please login.', 'Success', {
          timeOut: 3000,
          progressBar: true,
          closeButton: true
        });
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Registration error:', err);

        // Enhanced error handling
        let errorMessage = 'Registration failed. Please try again.';

        if (err.error?.errors) {
          // Handle validation errors from backend
          if (err.error.errors.userDto) {
            errorMessage = err.error.errors.userDto.join('\n');
          } else if (err.error.errors['$.Role']) {
            errorMessage = 'Invalid role selection. Please choose a valid role.';
          }
        } else if (err.error?.message) {
          errorMessage = err.error.message;
        } else if (err.message) {
          errorMessage = err.message;
        }

        alert(errorMessage);
      }
    });
  }

  // Helper methods for template validation
  get name() { return this.registerForm.get('name'); }
  get email() { return this.registerForm.get('email'); }
  get passwordHash() { return this.registerForm.get('passwordHash'); }
  get role() { return this.registerForm.get('role'); }
}