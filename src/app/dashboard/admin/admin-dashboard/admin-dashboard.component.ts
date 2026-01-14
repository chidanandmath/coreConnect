import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserManagementComponent } from '../../admin/user-management/user-management.component';
import { RoleManagementComponent } from '../../admin/role-management/role-management.component';
import { ActivityLogComponent } from '../../admin/activity-log/activity-log.component';
import { HeaderComponent } from '../../../core/header/header.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, HeaderComponent, UserManagementComponent, RoleManagementComponent, ActivityLogComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent {

}
