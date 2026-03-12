import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-recipe-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recipe-details.component.html'
})
export class RecipeDetailsComponent implements OnInit {
  recipes: any[] = [];
  selectedRecipeId: any = null;
  baseServings = 1;
  targetServings = 1;
  ingredients: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getRecipes().subscribe(data => {
      this.recipes = data;
      if (this.recipes.length > 0) {
        this.selectedRecipeId = this.recipes[0].id;
        this.loadRecipe(this.selectedRecipeId);
      }
    });
  }

  loadRecipe(id: number) {
    this.api.getRecipeById(id).subscribe(data => {
      this.baseServings = data.baseServings;
      this.targetServings = data.baseServings;
      this.ingredients = data.ingredients;
    });
  }

  getScaledQuantity(qty: number) {
    return ((qty * this.targetServings) / this.baseServings).toFixed(2);
  }
}