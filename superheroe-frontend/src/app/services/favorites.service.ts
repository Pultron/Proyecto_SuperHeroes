import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Superheroe } from '../models';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private http = inject(HttpClient);
  private apiUrl = '/api/heroes/favorites';

  getFavorites(): Observable<Superheroe[]> {
    return this.http.get<Superheroe[]>(this.apiUrl, {
      headers: this.authHeaders()
    });
  }

  addFavorite(heroeId: number): Observable<any> {
    return this.http.post(this.apiUrl, { heroId: heroeId }, {
      headers: this.authHeaders()
    });
  }

  removeFavorite(heroeId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${heroeId}`, {
      headers: this.authHeaders()
    });
  }

  private authHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    if (!token) {
      throw new Error('No se encontro el token de autenticacion');
    }

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }
}
