import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { Superheroe } from '../../models';
import { HeroesService } from '../../services/heroes.service';
import { NotifyService } from '../../services/notify.service';

type QuizQuestion = {
  hero: Superheroe;
  clueTitle: string;
  clue: string;
  options: Superheroe[];
};

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss']
})
export class QuizComponent implements OnInit {
  heroes: Superheroe[] = [];
  question: QuizQuestion | null = null;
  selectedHeroId = 0;
  answered = false;
  correct = false;
  loading = true;
  score = 0;
  attempts = 0;
  message = '';

  private heroesService = inject(HeroesService);
  private notify = inject(NotifyService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadHeroes();
  }

  loadHeroes(): void {
    this.loading = true;
    this.message = 'Cargando quiz...';

    this.heroesService.getCatalog().pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      })
    ).subscribe({
      next: (data) => {
        this.heroes = Array.isArray(data) ? data : [];
        if (this.heroes.length < 2) {
          this.message = 'Se necesitan al menos dos heroes para jugar.';
          return;
        }

        this.message = 'Adivina el superheroe usando las pistas del catalogo.';
        this.newQuestion();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.message = 'No se pudo cargar el quiz.';
        this.notify.error('Error al cargar el quiz');
        this.cdr.detectChanges();
      }
    });
  }

  newQuestion(): void {
    const hero = this.pickRandom(this.heroes);
    const clues = [
      { title: 'Poder', value: hero.poder },
      { title: 'Fortaleza', value: hero.fortaleza },
      { title: 'Resistencia', value: hero.resistencia },
      { title: 'Debilidad', value: hero.debilidad }
    ].filter((item) => item.value);

    const clue = this.pickRandom(clues);
    const wrongOptions = this.shuffle(this.heroes.filter((item) => item.id !== hero.id)).slice(0, 3);

    this.question = {
      hero,
      clueTitle: clue.title,
      clue: clue.value,
      options: this.shuffle([hero, ...wrongOptions])
    };
    this.selectedHeroId = 0;
    this.answered = false;
    this.correct = false;
  }

  answer(heroId: number): void {
    if (!this.question || this.answered) {
      return;
    }

    this.selectedHeroId = heroId;
    this.answered = true;
    this.attempts += 1;
    this.correct = heroId === this.question.hero.id;

    if (this.correct) {
      this.score += 1;
      this.notify.success('Respuesta correcta');
    } else {
      this.notify.info(`Era ${this.question.hero.nombre}`);
    }

    this.cdr.detectChanges();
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

  private pickRandom<T>(items: T[]): T {
    return items[Math.floor(Math.random() * items.length)];
  }

  private shuffle<T>(items: T[]): T[] {
    return [...items].sort(() => Math.random() - 0.5);
  }
}
