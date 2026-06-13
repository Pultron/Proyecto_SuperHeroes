import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
import { NotifyService } from './services/notify.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = signal('SuperHero App');
  authService = inject(AuthService);
  notify = inject(NotifyService);
  private router = inject(Router);

  logout(): void {
    this.authService.logout();
    this.notify.info('Sesion cerrada');
    this.router.navigate(['/login']);
  }
}
