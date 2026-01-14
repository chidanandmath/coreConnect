import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorCaseService } from '../services/doctor-case.service';
import { PatientMedicalReportService } from '../../patient/services/patient-medical-report.service';

@Component({
  selector: 'app-report-finalization',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './report-finalization.component.html',
  styleUrls: ['./report-finalization.component.scss']
})
export class ReportFinalizationComponent implements OnInit {
  cases: any[] = [];
  selectedCase: any = null;
  finalNotes: string = '';
  showModal: boolean = false;
  finalizingCaseId: string = '';
  message: string = '';
  messageType: 'success' | 'error' | '' = '';

  constructor(
    private doctorCaseService: DoctorCaseService,
    private medicalReportService: PatientMedicalReportService
  ) {}

  ngOnInit() {
    this.loadCases();
  }

  loadCases() {
    this.doctorCaseService.getCases().subscribe(cases => {
      // Filter for cases that are in-review or ready to finalize
      this.cases = cases.filter(c => c.status === 'in-review' || c.status === 'assigned');
    });
  }

  selectCase(caseData: any) {
    this.selectedCase = caseData;
    this.finalNotes = caseData.findings || '';
  }

  openFinalizationModal() {
    if (!this.selectedCase) {
      this.showMessage('Please select a case first', 'error');
      return;
    }
    this.finalizingCaseId = this.selectedCase.id;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.finalNotes = '';
    this.finalizingCaseId = '';
  }

  confirmFinalization() {
    if (!this.finalizingCaseId) return;

    // Update case status to finalized
    this.doctorCaseService.finalizeCase(this.finalizingCaseId);
    
    // Update associated medical report as finalized
    if (this.selectedCase.patientId) {
      const reportId = `report_${this.selectedCase.patientId}_${this.selectedCase.id}`;
      this.medicalReportService.updateReportStatus(reportId, 'finalized', this.finalNotes);
      
      this.showMessage(`Report for ${this.selectedCase.patientName} finalized successfully!`, 'success');
      this.closeModal();
      this.selectedCase = null;
      this.loadCases();
    }
  }

  showMessage(text: string, type: 'success' | 'error') {
    this.message = text;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
      this.messageType = '';
    }, 4000);
  }
}
