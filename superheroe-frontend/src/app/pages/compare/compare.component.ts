import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { Superheroe } from '../../models';
import { HeroesService } from '../../services/heroes.service';
import { NotifyService } from '../../services/notify.service';

@Component({
  selector: 'app-compare',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './compare.component.html',
  styleUrls: ['./compare.component.scss']
})
export class CompareComponent implements OnInit {
  heroes: Superheroe[] = [];
  firstHeroId = 0;
  secondHeroId = 0;
  loading = true;
  message = '';

  private heroesService = inject(HeroesService);
  private notify = inject(NotifyService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadHeroes();
  }

  get firstHero(): Superheroe | undefined {
    return this.heroes.find((hero) => hero.id === Number(this.firstHeroId));
  }

  get secondHero(): Superheroe | undefined {
    return this.heroes.find((hero) => hero.id === Number(this.secondHeroId));
  }

  get canCompare(): boolean {
    return Boolean(this.firstHero && this.secondHero && this.firstHeroId !== this.secondHeroId);
  }

  loadHeroes(): void {
    this.loading = true;
    this.message = 'Cargando heroes...';

    this.heroesService.getCatalog().pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      })
    ).subscribe({
      next: (data) => {
        this.heroes = Array.isArray(data) ? data : [];
        this.message = this.heroes.length
          ? 'Elige dos superheroes para comparar sus atributos.'
          : 'No hay superheroes disponibles para comparar.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.message = 'No se pudo cargar el catalogo.';
        this.notify.error('Error al cargar heroes');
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
