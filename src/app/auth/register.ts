import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './auth.css',
})
export class Register {
  private authService = inject(AuthService);
  private router = inject(Router);

  protected serverErrors = signal<Record<string, string[]>>({});

  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
    password_confirmation: new FormControl('', [Validators.required]),
  });

  protected fieldError(field: string): string | null {
    const errors = this.serverErrors()[field];
    return errors?.length ? errors[0] : null;
  }

  submit() {
    if (!this.registerForm.valid) {
      return;
    }
    this.serverErrors.set({});

    this.authService.register(this.registerForm.value as any).subscribe({
      next: () => this.router.navigate(['/product']),
      error: (err: HttpErrorResponse) => {
        if (err.status === 422) {
          this.serverErrors.set(err.error?.errors ?? {});
        }
      },
    });
  }
}
