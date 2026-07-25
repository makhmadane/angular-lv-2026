import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse, AuthUser, LoginRequest, RegisterRequest } from '../models/auth-model';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

@Injectable({ providedIn: 'root' })
export class AuthService {

    private httpClient = inject(HttpClient);
    private apiUrl = environment.apiUrl;

    private currentUserSignal = signal<AuthUser | null>(this.readUser());
    currentUser = this.currentUserSignal.asReadonly();
    isAuthenticated = computed(() => !!this.currentUserSignal());

    login(credentials: LoginRequest){
      return this.httpClient
        .post<AuthResponse>(`${this.apiUrl}/login`, credentials)
        .pipe(tap((res) => this.setSession(res)));
    }

    register(data: RegisterRequest){
      return this.httpClient
        .post<AuthResponse>(`${this.apiUrl}/register`, data)
        .pipe(tap((res) => this.setSession(res)));
    }

    logout(){
      return this.httpClient
        .post(`${this.apiUrl}/logout`, {})
        .pipe(tap(() => this.clearSession()));
    }

    getToken(): string | null {
      return localStorage.getItem(TOKEN_KEY);
    }

    private setSession(res: AuthResponse){
      localStorage.setItem(TOKEN_KEY, res.token);
      localStorage.setItem(USER_KEY, JSON.stringify(res.user));
      this.currentUserSignal.set(res.user);
    }

    private clearSession(){
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      this.currentUserSignal.set(null);
    }

    private readUser(): AuthUser | null {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    }

}
