import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

type CurrentUser = {
  nombre: string;
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<CurrentUser | null>(null);
  private http = inject(HttpClient);
  private apiUrl = '/api/auth/login';

  constructor() {
    const savedUser = localStorage.getItem('user_name');
    const token = localStorage.getItem('token');

    if (savedUser && token) {
      this.currentUser.set({ nombre: savedUser });
    }
  }

  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post<any>(this.apiUrl, credentials).pipe(
      tap((response) => {
        const token = response?.token;
        const nombre = response?.nombre ?? response?.user?.nombre ?? response?.usuario?.nombre;

        if (token && nombre) {
          this.setLoginData(nombre, token);
        }
      })
    );
  }

  setLoginData(nombre: string, token: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('user_name', nombre);
    this.currentUser.set({ nombre });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('user_name');
    this.currentUser.set(null);
  }

  isLoggedIn(): boolean {
    return Boolean(localStorage.getItem('token'));
  }
}
