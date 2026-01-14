import { Injectable } from '@angular/core';
import users from '../../../assets/mock-users.json';

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(username: string, password: string): boolean {
    const user = users.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout() {
    localStorage.clear();
  }

  getUser() {
    return JSON.parse(localStorage.getItem('user') || 'null');
  }

  getRole(): string {
    return this.getUser()?.role;
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }
}
