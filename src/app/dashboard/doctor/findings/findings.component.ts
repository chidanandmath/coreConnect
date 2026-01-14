import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorCaseService, PatientCase } from '../services/doctor-case.service';

@Component({
  selector: 'app-findings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './findings.component.html',
  styleUrl: './findings.component.scss'
})
export class FindingsComponent implements OnInit {
  cases: PatientCase[] = [];
  selectedCase: PatientCase | null = null;
  findingsText = '';
  showModal = false;

  constructor(private caseService: DoctorCaseService) {}

  ngOnInit() {
    this.caseService.getCases().subscribe(cases => this.cases = cases.filter(c => c.status !== 'finalized'));
  }

  selectCase(caseItem: PatientCase) {
    this.selectedCase = caseItem;
    this.findingsText = caseItem.findings || '';
  }

  saveFinding() {
    if (!this.selectedCase || !this.findingsText) {
      alert('Please enter findings');
      return;
    }
    this.caseService.addFindings(this.selectedCase.id, this.findingsText);
    this.showModal = false;
    alert('Findings saved!');
  }

  openFindingsModal() {
    if (!this.selectedCase) { alert('Select a case first'); return; }
    this.findingsText = this.selectedCase.findings || '';
    this.showModal = true;
  }
}
