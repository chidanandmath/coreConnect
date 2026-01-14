import { Injectable } from '@angular/core';
import usersData from '../../../../assets/mock-users.json';

export interface UserRecord {
  username: string;
  password: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private storageKey = 'users';

  constructor() {
    this.ensureUsersLoaded();
  }

  private ensureUsersLoaded() {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) {
      localStorage.setItem(this.storageKey, JSON.stringify(usersData));
    }
  }

  listUsers(): UserRecord[] {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  getUser(username: string): UserRecord | undefined {
    return this.listUsers().find(u => u.username === username);
  }

  addUser(user: UserRecord) {
    const users = this.listUsers();
    users.push(user);
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  updateUser(username: string, updates: Partial<UserRecord>) {
    const users = this.listUsers();
    const idx = users.findIndex(u => u.username === username);
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...updates } as UserRecord;
      localStorage.setItem(this.storageKey, JSON.stringify(users));
    }
  }

  deleteUser(username: string) {
    const users = this.listUsers().filter(u => u.username !== username);
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }
}
