import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface User {
  id: number;
  name: string;
  username: string;
  role: string;
  active: boolean;
  token?: string;
  // Action codes granted to an employee (e.g. 'stock.adjust'); the owner has every permission
  permissions?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private apiUrl = `${environment.apiUrl}/users`;
  currentUser: User | null = null;

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/login`, { username, password }).pipe(
      tap(user => {
        this.currentUser = user;
      })
    );
  }

  // The session lives only in memory: clearing the user is enough to log out
  logout(): void {
    this.currentUser = null;
  }

  getToken(): string {
    return this.currentUser?.token ?? '';
  }

  isOwner(): boolean {
    return this.currentUser?.role === 'owner';
  }

  hasPermission(actionCode: string): boolean {
    if (this.isOwner()) return true;
    return this.currentUser?.permissions?.includes(actionCode) ?? false;
  }

}
