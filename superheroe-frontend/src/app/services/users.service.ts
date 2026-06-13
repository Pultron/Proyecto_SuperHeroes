import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type UserRegistration = {
  nombre: string;
  email: string;
  password: string;
  role: 'user';
};

@Injectable({ providedIn: 'root' })
export class UsersService {
  private http = inject(HttpClient);
  private apiUrl = '/api/auth/register';

  registerUser(userData: UserRegistration): Observable<any> {
    return this.http.post(this.apiUrl, userData);
  }
}
