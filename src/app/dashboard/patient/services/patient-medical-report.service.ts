import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MedicalReportService, MedicalReport } from './medical-report.service';
import { AuthService } from '../../../core/services/auth.service';

@Injectable({ providedIn: 'root' })
export class PatientMedicalReportService {
  constructor(private reportService: MedicalReportService, private auth: AuthService) {}

  getReports(): Observable<MedicalReport[]> {
    const user = this.auth.getUser();
    const patientId = user?.username;
    return this.reportService.getReports(patientId);
  }

  uploadReport(report: Omit<MedicalReport, 'id' | 'patientId'>) {
    const user = this.auth.getUser();
    const patientId = user?.username || '';
    return this.reportService.uploadReport({ ...report, patientId } as Omit<MedicalReport, 'id'>);
  }

  getFinalizedReports(): Observable<MedicalReport[]> {
    const user = this.auth.getUser();
    const patientId = user?.username;
    return this.reportService.getFinalizedReports(patientId);
  }

  updateReportStatus(id: string, status: 'pending' | 'reviewed' | 'finalized', doctorNotes?: string) {
    return this.reportService.updateReportStatus(id, status, doctorNotes);
  }
}
