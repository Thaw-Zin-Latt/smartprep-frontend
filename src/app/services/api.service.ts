import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:5001/api';

  constructor(private http: HttpClient) { }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, credentials);
  }

  register(user: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/register`, user);
  }

  getRecipes(): Observable<any> {
    return this.http.get(`${this.baseUrl}/recipes`);
  }

  getRecipeById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/recipes/${id}`);
  }

  scheduleMeal(plan: any): Observable<any> {
    const token = localStorage.getItem('token');
    return this.http.post(`${this.baseUrl}/recipes/schedule`, plan, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  updatePreferences(preferences: any): Observable<any> {
    const token = localStorage.getItem('token');
    return this.http.put(`${this.baseUrl}/auth/preferences`, { preferences }, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
}