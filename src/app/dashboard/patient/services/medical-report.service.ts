import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface MedicalReport {
  id: string;
  patientId: string;
  fileName: string;
  fileType: string;
  uploadDate: string;
  category: 'lab' | 'imaging' | 'prescription' | 'other';
  status: 'pending' | 'reviewed' | 'finalized';
  doctorNotes?: string;
  fileData?: string; // base64 encoded
}

@Injectable({ providedIn: 'root' })
export class MedicalReportService {
  private reports: MedicalReport[] = [];
  private reportsSubject = new BehaviorSubject<MedicalReport[]>([]);

  constructor() {
    this.loadReports();
  }

  private loadReports() {
    const stored = localStorage.getItem('medicalReports');
    if (stored) {
      this.reports = JSON.parse(stored);
    } else {
      this.reports = [
        {
          id: '1',
          patientId: 'patient',
          fileName: 'Blood_Test_2025-12-20.pdf',
          fileType: 'pdf',
          uploadDate: '2025-12-20',
          category: 'lab',
          status: 'finalized',
          doctorNotes: 'Normal blood count. All parameters within normal range.'
        }
      ];
      this.saveReports();
    }
    this.reportsSubject.next(this.reports);
  }

  private saveReports() {
    localStorage.setItem('medicalReports', JSON.stringify(this.reports));
    this.reportsSubject.next(this.reports);
  }

  getReports(patientId: string): Observable<MedicalReport[]> {
    return this.reportsSubject.asObservable();
  }

  uploadReport(report: Omit<MedicalReport, 'id'>): MedicalReport {
    const newReport: MedicalReport = {
      ...report,
      id: Date.now().toString()
    };
    this.reports.push(newReport);
    this.saveReports();
    return newReport;
  }

  updateReportStatus(id: string, status: 'pending' | 'reviewed' | 'finalized', doctorNotes?: string) {
    const index = this.reports.findIndex(r => r.id === id);
    if (index !== -1) {
      this.reports[index] = {
        ...this.reports[index],
        status,
        doctorNotes: doctorNotes || this.reports[index].doctorNotes
      };
      this.saveReports();
    }
  }

  getFinalizedReports(patientId: string): Observable<MedicalReport[]> {
    return new Observable(observer => {
      this.reportsSubject.subscribe(reports => {
        const finalized = reports.filter(r => r.status === 'finalized');
        observer.next(finalized);
      });
    });
  }
}
