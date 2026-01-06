import { Routes } from '@angular/router';
import { HeroV1Component } from './pages/hero-v1/hero-v1.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  /* Default redirect */
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },

  /* Home */
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
  },

  /* Dashboard (protected example) */
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(
        (c) => c.DashboardComponent
      ),
  },

  /* Services */
  {
    path: 'services',
    loadComponent: () =>
      import('./pages/services/services.component').then(
        (c) => c.ServicesComponent
      ),
  },

  /* Analytics */
  {
    path: 'analytics',
    loadComponent: () =>
      import('./pages/analytics/analytics.component').then(
        (c) => c.AnalyticsComponent
      ),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings/settings.component').then(
        (c) => c.SettingsComponent
      ),
  },
  {
    path: 'recipes/:id',
    loadComponent: () =>
      import('./pages/settings/recipe-detail.component').then(
        (c) => c.RecipeDetailComponent
      ),
  },

  /* Error page (explicit) */
  {
    path: 'error',
    loadComponent: () =>
      import('./pages/error.component').then((m) => m.ErrorComponent),
  },

  /* 404 - MUST be last */
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found.component').then((m) => m.NotFoundComponent),
  },
];
