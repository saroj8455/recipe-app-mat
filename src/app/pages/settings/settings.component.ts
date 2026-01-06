import { Component, inject, OnInit } from '@angular/core';
import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { combineLatestWith, map, startWith } from 'rxjs/operators';
import { AsyncPipe, CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {
  DESKTOP_LAYOUT,
  HANDSET_LAYOUT,
  SETTINGS_CARDS,
} from './settings.config';
import { Recipe } from './recipe';
import { RecipeService } from '../services/recipe.service';
import { combineLatest } from 'rxjs/internal/observable/combineLatest';
import { SearchService } from '../services/search.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css',
  standalone: true,
  imports: [
    CommonModule,
    AsyncPipe,
    MatGridListModule,
    MatMenuModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
  ],
})
export class SettingsComponent implements OnInit {
  private breakpointObserver = inject(BreakpointObserver);
  settingsCards = SETTINGS_CARDS;

  /** Based on the screen size, switch from standard to one column per row */
  // cards = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
  //   map(({ matches }) => {
  //     if (matches) {
  //       return [
  //         { title: 'Card 1', cols: 2, rows: 1 },
  //         { title: 'Card 2', cols: 2, rows: 1 },
  //         { title: 'Card 3', cols: 2, rows: 1 },
  //         { title: 'Card 4', cols: 2, rows: 1 },
  //       ];
  //     }

  //     return [
  //       { title: 'Card 1', cols: 2, rows: 1 },
  //       { title: 'Card 2', cols: 1, rows: 1 },
  //       { title: 'Card 3', cols: 1, rows: 2 },
  //       { title: 'Card 4', cols: 1, rows: 1 },
  //     ];
  //   })
  // );
  cards$ = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    map(({ matches }) => {
      const layout = matches ? HANDSET_LAYOUT : DESKTOP_LAYOUT;

      return SETTINGS_CARDS.map((card, index) => ({
        ...card,
        cols: layout[index].cols,
        rows: layout[index].rows,
      }));
    })
  );

  recipes$ = this.recipeService.getRecipes();

  filteredRecipes$ = this.recipes$.pipe(
    combineLatestWith(this.searchService.search$),
    map(([recipes, search]) => {
      const term = search.toLowerCase();

      return recipes.filter(
        (r) =>
          r.name.toLowerCase().includes(term) ||
          r.cuisine.toLowerCase().includes(term) ||
          r.difficulty.toLowerCase().includes(term)
      );
    })
  );

  recipesv1: Recipe[] = [];

  constructor(
    private router: Router,
    private recipeService: RecipeService,
    private searchService: SearchService
  ) {}

  ngOnInit() {
    this.recipeService.getRecipes().subscribe((data) => {
      this.recipesv1 = data;
    });
  }
  openRecipe(id: number) {
    this.router.navigate(['/recipes', id]);
  }
  trackById(_: number, item: any) {
    return item.id;
  }
}
