import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username = '';
  password = '';
  selectedRole: 'ADMIN' | 'DOCTOR' | 'PATIENT' | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  selectRole(role: 'ADMIN' | 'DOCTOR' | 'PATIENT') {
    this.selectedRole = role;
  }

  login() {
    if (this.auth.login(this.username, this.password)) {
        if(this.username =='admin'){
        this.router.navigate(['/admin']);
        }else if(this.username =='doctor'){
          this.router.navigate(['/doctor']);
        }else if(this.username =='patient'){
        this.router.navigate(['/patient']);
        }
    } else {
      alert('Invalid credentials');
    }
  }

}
