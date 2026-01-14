import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import rolesData from '../../../../assets/roles.json';

@Component({
  selector: 'app-role-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './role-management.component.html',
  styleUrl: './role-management.component.scss'
})
export class RoleManagementComponent implements OnInit {
  roles: string[] = [];

  ngOnInit() {
    // Load roles from assets initially. roles.json maps role -> permissions array,
    // so extract the role names (object keys). If the file is an array, use it directly.
    if (Array.isArray(rolesData)) {
      this.roles = rolesData as string[];
    } else if (rolesData && typeof rolesData === 'object') {
      this.roles = Object.keys(rolesData as Record<string, any>);
    } else {
      this.roles = ['ADMIN', 'DOCTOR', 'PATIENT'];
    }
  }
}
