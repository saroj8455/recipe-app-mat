import { ActivatedRoute } from '@angular/router';
import { RecipeService } from '../services/recipe.service';
import { Recipe } from './recipe';
import { ConfigModule } from '../../config/config.module';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  imports: [ConfigModule],
  template: `
    <div class="detail-container">
      <mat-card *ngIf="recipe" class="detail-card">
        <img mat-card-image [src]="recipe.image" />

        <mat-card-title>{{ recipe.name }}</mat-card-title>
        <mat-card-subtitle>
          {{ recipe.cuisine }} · {{ recipe.difficulty }}
        </mat-card-subtitle>

        <mat-card-content>
          <p><strong>Prep:</strong> {{ recipe.prepTimeMinutes }} min</p>
          <p><strong>Cook:</strong> {{ recipe.cookTimeMinutes }} min</p>
          <p><strong>Servings:</strong> {{ recipe.servings }}</p>

          <h3>Ingredients</h3>
          <ul>
            <li *ngFor="let item of recipe.ingredients">
              {{ item }}
            </li>
          </ul>

          <h3>Instructions</h3>
          <ol>
            <li *ngFor="let step of recipe.instructions">
              {{ step }}
            </li>
          </ol>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: `

.title {
  margin-left: 0.75rem;
  font-size: 1.125rem;
  font-weight: 500;
}

/* Container with mobile margins */
.detail-container {
  padding-inline: clamp(0.75rem, 4vw, 1.25rem);
  padding-top: 0.75rem;
  padding-bottom: env(safe-area-inset-bottom);
}

/* Card */
.detail-card {
  border-radius: 0.75rem;
  overflow: hidden; /* keeps rounded corners with image */
}

.detail-card mat-card-content {
  padding: 1rem;
}

.detail-card mat-card-content h3 {
  margin-top: 1rem;
  margin-bottom: 0.5rem;
  font-size: 1.05rem;
}

.detail-card mat-card-content ul,
.detail-card mat-card-content ol {
  padding-left: 1.25rem;
}

.detail-card mat-card-content li {
  margin-bottom: 0.25rem;
}
/* Image */
.detail-card img {
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.detail-card mat-card-header {
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

/* Title */
.detail-card mat-card-title {
  font-size: 1.25rem;
  font-weight: 600;
  padding: 1rem;
}
/* Subtitle */
.detail-card mat-card-subtitle {
  margin-top: 0.25rem;
  font-size: 0.95rem;
  color: rgba(0, 0, 0, 0.6);
  padding: 1rem;
}
/* Meta text */
.meta {
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 1rem;
}
  `,
})
export class RecipeDetailComponent {
  recipe!: Recipe;

  constructor(private route: ActivatedRoute, private service: RecipeService) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getRecipeById(id).subscribe((r) => (this.recipe = r));
  }
}
