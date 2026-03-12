import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-grocery-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grocery-list.component.html'
})
export class GroceryListComponent {
  categories = [
    { 
      name: 'PRODUCE', 
      items: [{ name: 'Broccoli', done: false }, { name: 'Avocado', done: false }] 
    },
    { 
      name: 'MEAT & DAIRY', 
      items: [{ name: 'Ground Beef', done: false }, { name: 'Eggs', done: true }] 
    },
    { 
      name: 'PANTRY', 
      items: [{ name: 'Spaghetti', done: false }, { name: 'Soy Sauce', done: false }] 
    }
  ];

  toggleItem(item: any) {
    item.done = !item.done;
  }

  saveProgress() {
    alert('Grocery list progress saved successfully!');
  }
}