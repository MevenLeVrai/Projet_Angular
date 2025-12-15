import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InsriptionData {
  email: string;
  password: string;
  passwordConfirm: string;
  pseudo: string;
  cityCode: string;
  city: string;
  phone: string;
}

export interface ConnexionData {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  private apiUrl = 'http://localhost:3000'; // Adaptez selon votre port

  constructor(private http: HttpClient) {}

  register(data: InsriptionData): Observable<any> {
    return this.http.post(`${this.apiUrl}/signup`, data);
  }

  login(credentials: ConnexionData): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }


  resetPassword(data: { email: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/reset-password`, data);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
