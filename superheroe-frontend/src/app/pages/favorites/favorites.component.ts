import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { FavoritesService } from '../../services/favorites.service';
import { NotifyService } from '../../services/notify.service';
import { AuthService } from '../../services/auth.service';
import { Superheroe } from '../../models';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent implements OnInit {
  favorites: Superheroe[] = [];
  loading = true;
  message = '';

  private favService = inject(FavoritesService);
  private notify = inject(NotifyService);
  private router = inject(Router);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.loading = true;
    this.message = 'Cargando favoritos...';

    this.favService.getFavorites().pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      })
    ).subscribe({
      next: (data) => {
        const favorites = Array.isArray(data) ? data : [];
        this.favorites = favorites.map((hero) => ({ ...hero, esFavorito: true }));
        this.message = this.favorites.length
          ? `Mostrando ${this.favorites.length} heroes favoritos.`
          : 'No tienes heroes favoritos aun.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 401) {
          this.notify.info('Debe iniciar sesion para ver favoritos');
          this.authService.logout();
          this.router.navigate(['/login']);
          this.cdr.detectChanges();
          return;
        }

        console.error(err);
        this.message = 'Error al cargar favoritos.';
        this.notify.error('No se pudieron cargar los favoritos');
        this.cdr.detectChanges();
      }
    });
  }

  removeFromFavorites(heroe: Superheroe): void {
    this.favService.removeFavorite(heroe.id).subscribe({
      next: () => {
        this.favorites = this.favorites.filter((item) => item.id !== heroe.id);
        this.message = this.favorites.length
          ? `Mostrando ${this.favorites.length} heroes favoritos.`
          : 'No tienes heroes favoritos aun.';
        this.notify.info(`${heroe.nombre} eliminado de favoritos`);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.notify.error('No se pudo eliminar de favoritos');
        this.cdr.detectChanges();
      }
    });
  }

  imagePath(imageUrl: string | null | undefined): string {
    if (!imageUrl) {
      return 'assets/images/placeholder.svg';
    }

    const imageName = String(imageUrl);

    if (imageName.startsWith('http://') || imageName.startsWith('https://')) {
      return imageName;
    }

    const fileName = imageName.startsWith('/') ? imageName.substring(1) : imageName;
    return `assets/images/${fileName}`;
  }
}
