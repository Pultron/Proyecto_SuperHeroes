import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Superheroe } from '../models';

export type Heroe = Omit<Superheroe, 'id'> & {
  id?: number;
};

@Injectable({ providedIn: 'root' })
export class HeroesService {
  private http = inject(HttpClient);
  private apiUrl = '/api/heroes';

  getCatalog(): Observable<Superheroe[]> {
    return this.http.get<Superheroe[]>(`${this.apiUrl}/catalog`);
  }

  addFavorite(heroeId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/favorites`, { heroId: heroeId }, {
      headers: this.authHeaders()
    });
  }

  createHero(hero: Heroe): Observable<Superheroe> {
    this.validateHero(hero);
    return this.http.post<Superheroe>(this.apiUrl, hero, {
      headers: this.authHeaders()
    });
  }

  updateHero(id: number, hero: Partial<Superheroe>): Observable<Superheroe> {
    return this.http.put<Superheroe>(`${this.apiUrl}/${id}`, hero, {
      headers: this.authHeaders()
    });
  }

  deleteHero(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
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

  private validateHero(hero: Heroe): void {
    if (
      !hero.nombre?.trim() ||
      !hero.poder?.trim() ||
      !hero.fortaleza?.trim() ||
      !hero.resistencia?.trim() ||
      !hero.debilidad?.trim() ||
      !hero.imagen_url?.trim()
    ) {
      throw new Error('Todos los campos del heroe son obligatorios');
    }
  }
}
