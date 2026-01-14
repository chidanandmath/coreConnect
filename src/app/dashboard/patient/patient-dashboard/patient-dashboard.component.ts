import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentBookingComponent } from '../appointment-booking/appointment-booking.component';
import { MedicalReportUploadComponent } from '../medical-report-upload/medical-report-upload.component';
import { FinalizedReportsComponent } from '../finalized-reports/finalized-reports.component';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../../core/header/header.component';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    AppointmentBookingComponent,
    MedicalReportUploadComponent,
    FinalizedReportsComponent
  ],
  templateUrl: './patient-dashboard.component.html',
  styleUrl: './patient-dashboard.component.scss'
})
export class PatientDashboardComponent {
  patientName = '';

  constructor(private authService: AuthService, private router: Router) {
    const user = this.authService.getUser();
    this.patientName = user?.username || 'Patient';
  }

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }
}

