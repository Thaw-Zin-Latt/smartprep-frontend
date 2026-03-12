import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  meals = ['BREAKFAST', 'LUNCH', 'DINNER'];
  recipes: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getRecipes().subscribe(data => {
      this.recipes = data;
    });
  }

  schedule(recipeId: string, mealType: string) {
    if (!recipeId) return;
    
    const plan = {
      recipeId: parseInt(recipeId),
      date: new Date().toISOString().split('T')[0],
      mealType: mealType
    };
    
    this.api.scheduleMeal(plan).subscribe({
      next: () => alert(`${mealType} scheduled successfully!`),
      error: (err) => alert('Error scheduling meal: ' + err.message)
    });
  }
}