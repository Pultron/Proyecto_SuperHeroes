import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HeroesService, Heroe } from '../../services/heroes.service';
import { NotifyService } from '../../services/notify.service';

@Component({
  selector: 'app-add-hero',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-hero.component.html',
  styleUrls: ['./add-hero.component.scss']
})
export class AddHeroComponent {
  fileNameSelected = '';
  loading = false;

  private fb = inject(FormBuilder);
  private heroService = inject(HeroesService);
  private notify = inject(NotifyService);
  private router = inject(Router);

  heroForm = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    poder: ['', Validators.required],
    fortaleza: ['', Validators.required],
    resistencia: ['', Validators.required],
    debilidad: ['', Validators.required],
    imagen_url: ['', Validators.required]
  });

  get heroData(): Heroe {
    return this.heroForm.getRawValue();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      this.fileNameSelected = file.name;
      this.heroForm.patchValue({ imagen_url: file.name });
    }
  }

  get fullImagePath(): string {
    const imageName = this.heroForm.controls.imagen_url.value || 'placeholder.svg';

    if (imageName.startsWith('http://') || imageName.startsWith('https://')) {
      return imageName;
    }

    return `assets/images/${imageName}`;
  }

  onSubmit(): void {
    if (this.heroForm.invalid) {
      this.heroForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const hero = this.heroData;

    this.heroService.createHero(hero).subscribe({
      next: () => {
        this.loading = false;
        this.notify.success(`${hero.nombre} ha sido reclutado`);
        this.router.navigate(['/catalog']);
      },
      error: (err) => {
        this.loading = false;
        console.error(err);
        this.notify.error('Error al registrar al heroe. Revisa los datos.');
      }
    });
  }

  resetForm(): void {
    this.heroForm.reset(this.emptyHero());
    this.fileNameSelected = '';
  }

  private emptyHero(): Heroe {
    return {
      nombre: '',
      poder: '',
      fortaleza: '',
      resistencia: '',
      debilidad: '',
      imagen_url: ''
    };
  }
}
