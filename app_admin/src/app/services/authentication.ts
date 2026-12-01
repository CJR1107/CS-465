import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Authentication {
  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<{ token: string }>(
      'http://localhost:3000/api/login',
      { email, password }
    ).pipe(
      tap(response => {
        sessionStorage.setItem('travlr-token', response.token);
      })
    );
  }

  getToken(): string | null {
    return sessionStorage.getItem('travlr-token');
  }

  isLoggedIn(): boolean {
    try {
      const token = this.getToken();
      if (!token) return false;
      const payload = JSON.parse(atob(
        token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
      ));
      return payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  logout(): void {
    sessionStorage.removeItem('travlr-token');
  }
}
