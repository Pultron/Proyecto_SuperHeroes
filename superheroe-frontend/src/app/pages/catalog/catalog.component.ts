import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { HeroesService } from '../../services/heroes.service';
import { NotifyService } from '../../services/notify.service';
import { AuthService } from '../../services/auth.service';
import { Superheroe } from '../../models';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss']
})
export class CatalogComponent implements OnInit {
  heroes: Superheroe[] = [];
  loading = true;
  message = '';

  private heroesService = inject(HeroesService);
  private notify = inject(NotifyService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadCatalog();
  }

  loadCatalog(): void {
    this.loading = true;
    this.message = 'Cargando catalogo...';

    this.heroesService.getCatalog().pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      })
    ).subscribe({
      next: (data) => {
        this.heroes = Array.isArray(data) ? data : [];
        this.message = this.heroes.length
          ? `Mostrando ${this.heroes.length} superheroes disponibles.`
          : 'No hay superheroes en el catalogo.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = 'No se pudo cargar el catalogo.';
        console.error(err);
        this.notify.error('Error al cargar el catalogo');
        this.cdr.detectChanges();
      }
    });
  }

  addToFavorites(heroe: Superheroe): void {
    if (!this.authService.isLoggedIn()) {
      this.notify.info('Inicia sesion para guardar favoritos');
      this.router.navigate(['/login']);
      return;
    }

    this.heroesService.addFavorite(heroe.id).subscribe({
      next: () => {
        heroe.esFavorito = true;
        this.notify.success(`${heroe.nombre} agregado a favoritos`);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.notify.error('No se pudo agregar a favoritos');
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
