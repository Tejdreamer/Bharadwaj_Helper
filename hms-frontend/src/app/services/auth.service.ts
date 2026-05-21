import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  login(userId: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { userId, password });
  }

  setLoggedIn(userId: string): void {
    localStorage.setItem('hms_user', userId);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('hms_user');
  }

  logout(): void {
    localStorage.removeItem('hms_user');
  }

  getUser(): string | null {
    return localStorage.getItem('hms_user');
  }
}
