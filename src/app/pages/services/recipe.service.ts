import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { Recipe } from '../settings/recipe';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private readonly API = 'https://dummyjson.com/recipes';

  constructor(private http: HttpClient) {}

  getRecipes(): Observable<Recipe[]> {
    return this.http
      .get<{ recipes: Recipe[] }>(this.API)
      .pipe(map((res) => res.recipes));
  }
  getRecipeById(id: number) {
    return this.http.get<Recipe>(`https://dummyjson.com/recipes/${id}`);
  }
}
