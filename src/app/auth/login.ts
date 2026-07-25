import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './auth.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  protected errorMessage = signal<string | null>(null);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  submit() {
    if (!this.loginForm.valid) {
      return;
    }
    this.errorMessage.set(null);

    this.authService.login(this.loginForm.value as any).subscribe({
      next: () => this.router.navigate(['/product']),
      error: (err: HttpErrorResponse) => {
        this.errorMessage.set(
          err.status === 401 || err.status === 422 ? 'Identifiants invalides' : 'Erreur serveur'
        );
      },
    });
  }
}
