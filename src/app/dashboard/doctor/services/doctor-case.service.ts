import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface PatientCase {
  id: string;
  patientId: string;
  patientName: string;
  caseType: string;
  status: 'assigned' | 'in-review' | 'finalized';
  images: CaseImage[];
  findings?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CaseImage {
  id: string;
  url: string;
  name: string;
  uploadedAt: string;
  reviewed: boolean;
}

@Injectable({ providedIn: 'root' })
export class DoctorCaseService {
  private casesSubject = new BehaviorSubject<PatientCase[]>([]);

  constructor() {
    this.loadCases();
  }

  private loadCases() {
    const stored = localStorage.getItem('doctorCases');
    if (stored) {
      this.casesSubject.next(JSON.parse(stored));
    } else {
      const initialCases: PatientCase[] = [
        {
          id: '1',
          patientId: 'patient',
          patientName: 'John Doe',
          caseType: 'X-Ray',
          status: 'assigned',
          images: [
            {
              id: 'img1',
              url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%23e0e0e0%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2224%22 fill=%22%23999%22%3EX-Ray Image%3C/text%3E%3C/svg%3E',
              name: 'chest_xray.jpg',
              uploadedAt: new Date().toISOString(),
              reviewed: false
            }
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
      localStorage.setItem('doctorCases', JSON.stringify(initialCases));
      this.casesSubject.next(initialCases);
    }
  }

  getCases(): Observable<PatientCase[]> {
    return this.casesSubject.asObservable();
  }

  getCaseById(id: string): PatientCase | undefined {
    return this.casesSubject.value.find(c => c.id === id);
  }

  updateCase(id: string, updates: Partial<PatientCase>) {
    const cases = this.casesSubject.value;
    const idx = cases.findIndex(c => c.id === id);
    if (idx !== -1) {
      cases[idx] = { ...cases[idx], ...updates, updatedAt: new Date().toISOString() };
      localStorage.setItem('doctorCases', JSON.stringify(cases));
      this.casesSubject.next(cases);
    }
  }

  markImageReviewed(caseId: string, imageId: string) {
    const caseItem = this.getCaseById(caseId);
    if (caseItem) {
      const images = caseItem.images.map(img => img.id === imageId ? { ...img, reviewed: true } : img);
      this.updateCase(caseId, { images, status: 'in-review' });
    }
  }

  addFindings(caseId: string, findings: string) {
    this.updateCase(caseId, { findings });
  }

  finalizeCase(caseId: string) {
    this.updateCase(caseId, { status: 'finalized' });
  }
}
