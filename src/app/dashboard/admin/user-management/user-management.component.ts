import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService, UserRecord } from '../services/admin.service';
import { ActivityLogService } from '../services/activity-log.service';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.scss'
})
export class UserManagementComponent implements OnInit {
  users: UserRecord[] = [];
  showForm = false;
  editing: UserRecord | null = null;

  form: UserRecord = { username: '', password: '', role: 'PATIENT' };

  constructor(private admin: AdminService, private log: ActivityLogService) {}

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    this.users = this.admin.listUsers();
  }

  startAdd() {
    this.editing = null;
    this.form = { username: '', password: '', role: 'PATIENT' };
    this.showForm = true;
  }

  startEdit(user: UserRecord) {
    this.editing = user;
    this.form = { ...user };
    this.showForm = true;
  }

  save() {
    if (!this.form.username) { alert('Username required'); return; }
    if (this.editing) {
      this.admin.updateUser(this.editing.username, this.form);
      this.log.push(`Updated user ${this.form.username}`);
    } else {
      if (this.admin.getUser(this.form.username)) { alert('User already exists'); return; }
      this.admin.addUser(this.form);
      this.log.push(`Added user ${this.form.username}`);
    }
    this.showForm = false;
    this.refresh();
  }

  deleteUser(username: string) {
    if (!confirm(`Delete user ${username}?`)) return;
    this.admin.deleteUser(username);
    this.log.push(`Deleted user ${username}`);
    this.refresh();
  }
}
