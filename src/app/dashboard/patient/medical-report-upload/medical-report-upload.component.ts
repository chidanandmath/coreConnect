import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MedicalReport } from '../services/medical-report.service';
import { PatientMedicalReportService } from '../services/patient-medical-report.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-medical-report-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medical-report-upload.component.html',
  styleUrl: './medical-report-upload.component.scss'
})
export class MedicalReportUploadComponent implements OnInit {
  showUploadForm = false;
  reports: MedicalReport[] = [];
  selectedFile: File | null = null;

  newReport = {
    fileName: '',
    category: 'lab' as const,
    description: ''
  };

  categories = [
    { id: 'lab', label: 'Lab Report' },
    { id: 'imaging', label: 'Imaging (X-ray, CT, MRI)' },
    { id: 'prescription', label: 'Prescription' },
    { id: 'other', label: 'Other' }
  ];

  constructor(
    private reportService: PatientMedicalReportService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.reportService.getReports().subscribe(
      reports => this.reports = reports
    );
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.newReport.fileName = file.name;
    }
  }

  uploadReport() {
    if (!this.selectedFile || !this.newReport.category) {
      alert('Please select a file and category');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.reportService.uploadReport({
        fileName: this.newReport.fileName,
        fileType: this.selectedFile?.name.split('.').pop() || 'unknown',
        uploadDate: new Date().toISOString().split('T')[0],
        category: this.newReport.category as 'lab' | 'imaging' | 'prescription' | 'other',
        status: 'pending',
        fileData: e.target.result
      });

      this.newReport = { fileName: '', category: 'lab', description: '' };
      this.selectedFile = null;
      this.showUploadForm = false;
      alert('Report uploaded successfully! Pending doctor review.');
    };
    reader.readAsDataURL(this.selectedFile);
  }

  getCategoryLabel(category: string): string {
    return this.categories.find(c => c.id === category)?.label || category;
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'reviewed': return '#3b82f6';
      case 'finalized': return '#10b981';
      default: return '#6b7280';
    }
  }
}
