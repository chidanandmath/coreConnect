import { Injectable } from '@angular/core';

export interface ActivityEntry {
  id: string;
  timestamp: string;
  actor?: string;
  action: string;
  details?: string;
}

@Injectable({ providedIn: 'root' })
export class ActivityLogService {
  private key = 'activityLog';

  list(): ActivityEntry[] {
    const stored = localStorage.getItem(this.key);
    return stored ? JSON.parse(stored) : [];
  }

  push(action: string, actor?: string, details?: string) {
    const entries = this.list();
    const entry: ActivityEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      actor,
      action,
      details
    };
    entries.unshift(entry);
    localStorage.setItem(this.key, JSON.stringify(entries));
  }

  clear() {
    localStorage.removeItem(this.key);
  }
}
