import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-error',
  imports: [MatButtonModule, MatIconModule, RouterModule],
  template: `
    <section class="error-page">
      <mat-icon class="error-icon">error_outline</mat-icon>

      <h1>Something went wrong</h1>
      <p>An unexpected error occurred. Please try again or return to home.</p>

      <div class="actions">
        <button mat-raised-button color="primary" routerLink="/home">
          Go Home
        </button>

        <button mat-stroked-button routerLink="/dashboard">Retry</button>
      </div>
    </section>
  `,
  styles: [
    `
      .error-page {
        min-height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;

        padding: 1.5rem;
        box-sizing: border-box;
      }

      .error-icon {
        font-size: 4rem;
        height: 4rem;
        width: 4rem;
        color: #d32f2f;
        margin-bottom: 1rem;
      }

      h1 {
        font-size: 1.5rem;
        margin: 0.5rem 0;
        font-weight: 600;
      }

      p {
        font-size: 1rem;
        opacity: 0.75;
        max-width: 22rem;
        margin-bottom: 2rem;
      }

      .actions {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
        justify-content: center;
      }
    `,
  ],
})
export class ErrorComponent {}
