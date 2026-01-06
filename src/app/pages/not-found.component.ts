import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-not-found',
  imports: [MatButtonModule, MatIconModule, RouterModule],
  template: `
    <section class="not-found-page">
      <mat-icon class="icon">search_off</mat-icon>

      <h1>Page not found</h1>
      <p>The page you’re looking for doesn’t exist or may have been moved.</p>

      <button mat-raised-button color="primary" routerLink="/home">
        Back to Home
      </button>
    </section>
  `,
  styles: [
    `
      .not-found-page {
        min-height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;

        padding: 1.5rem;
        box-sizing: border-box;
      }

      .icon {
        font-size: 4rem;
        height: 4rem;
        width: 4rem;
        color: #673ab7;
        margin-bottom: 1rem;
      }

      h1 {
        font-size: 1.5rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
      }

      p {
        font-size: 1rem;
        opacity: 0.75;
        max-width: 22rem;
        margin-bottom: 2rem;
      }
    `,
  ],
})
export class NotFoundComponent {}
