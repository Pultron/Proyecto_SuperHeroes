import { Routes } from '@angular/router';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { AuthGuard } from './guards/auth.guard';
import { UserRegistrationComponent } from './pages/user-registration/user-registration.component';
import { AboutComponent } from './pages/about/about.component';
import { LoginComponent } from './pages/login/login.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { AddHeroComponent } from './pages/add-hero/add-hero.component';
import { CompareComponent } from './pages/compare/compare.component';
import { QuizComponent } from './pages/quiz/quiz.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'catalog' },
  { path: 'catalog', component: CatalogComponent },
  { path: 'compare', component: CompareComponent },
  { path: 'quiz', component: QuizComponent },
  { path: 'user-registration', component: UserRegistrationComponent },
  { path: 'add-hero', component: AddHeroComponent, canActivate: [AuthGuard] },
  { path: 'about', component: AboutComponent },
  { path: 'login', component: LoginComponent },
  { path: 'favoritos', component: FavoritesComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: 'catalog' }
];
