import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientCasesComponent } from '../patient-cases/patient-cases.component';
import { ImageReviewComponent } from '../image-review/image-review.component';
import { FindingsComponent } from '../findings/findings.component';
import { ReportFinalizationComponent } from '../report-finalization/report-finalization.component';
import { HeaderComponent } from '../../../core/header/header.component';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, HeaderComponent, PatientCasesComponent, ImageReviewComponent, FindingsComponent, ReportFinalizationComponent],
  templateUrl: './doctor-dashboard.component.html',
  styleUrl: './doctor-dashboard.component.scss'
})
export class DoctorDashboardComponent implements OnInit {
  activeTab: string = 'cases';

  ngOnInit() {
    // Initialize with cases tab active
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }
}
