import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html'
})
export class ProfileComponent {
  preferences = [
    { name: 'Dairy-Free', enabled: false },
    { name: 'Low-Sugar', enabled: false },
    { name: 'Vegetarian', enabled: false },
    { name: 'Gluten-Free', enabled: false }
  ];

  constructor(private api: ApiService) {}

  save() {
    this.api.updatePreferences(this.preferences).subscribe({
      next: () => alert('Preferences saved successfully to database!'),
      error: (err) => alert('Error saving preferences: ' + err.message)
    });
  }

  cancel() {
    this.preferences.forEach(p => p.enabled = false);
    alert('Changes reverted.');
  }
}