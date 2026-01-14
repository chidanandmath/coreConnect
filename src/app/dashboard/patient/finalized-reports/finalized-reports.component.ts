import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedicalReport } from '../services/medical-report.service';
import { PatientMedicalReportService } from '../services/patient-medical-report.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-finalized-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './finalized-reports.component.html',
  styleUrl: './finalized-reports.component.scss'
})
export class FinalizedReportsComponent implements OnInit {
  finalizedReports: MedicalReport[] = [];
  expandedReport: string | null = null;

  constructor(
    private reportService: PatientMedicalReportService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.reportService.getFinalizedReports().subscribe(
      reports => this.finalizedReports = reports
    );
  }

  toggleReport(reportId: string) {
    this.expandedReport = this.expandedReport === reportId ? null : reportId;
  }

  downloadReport(report: MedicalReport) {
    if (!report.fileData) {
      alert('No file data available');
      return;
    }

    const link = document.createElement('a');
    link.href = report.fileData;
    link.download = report.fileName;
    link.click();
  }

  getCategoryIcon(category: string): string {
    switch (category) {
      case 'lab': return '🧪';
      case 'imaging': return '🖼️';
      case 'prescription': return '💊';
      default: return '📄';
    }
  }
}
