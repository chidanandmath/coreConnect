import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorCaseService, PatientCase } from '../services/doctor-case.service';

@Component({
  selector: 'app-patient-cases',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient-cases.component.html',
  styleUrl: './patient-cases.component.scss'
})
export class PatientCasesComponent implements OnInit {
  cases: PatientCase[] = [];
  selectedCase: PatientCase | null = null;

  constructor(private caseService: DoctorCaseService) {}

  ngOnInit() {
    this.caseService.getCases().subscribe(cases => this.cases = cases);
  }

  selectCase(caseItem: PatientCase) {
    this.selectedCase = caseItem;
  }

  getStatusBadge(status: string): string {
    switch (status) {
      case 'assigned': return '#3b82f6';
      case 'in-review': return '#f59e0b';
      case 'finalized': return '#10b981';
      default: return '#6b7280';
    }
  }
}
