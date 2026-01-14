import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorCaseService, PatientCase } from '../services/doctor-case.service';

@Component({
  selector: 'app-image-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './image-review.component.html',
  styleUrl: './image-review.component.scss'
})
export class ImageReviewComponent implements OnInit {
  cases: PatientCase[] = [];
  selectedCase: PatientCase | null = null;
  selectedImage: string | null = null;
  showModal = false;

  constructor(private caseService: DoctorCaseService) {}

  ngOnInit() {
    this.caseService.getCases().subscribe(cases => this.cases = cases.filter(c => c.images.length > 0));
  }

  selectCase(caseItem: PatientCase) {
    this.selectedCase = caseItem;
    if (caseItem.images.length > 0) {
      this.viewImage(caseItem.images[0].url, caseItem.images[0].id);
    }
  }

  viewImage(url: string, imageId: string) {
    this.selectedImage = url;
    this.showModal = true;
    if (this.selectedCase) {
      this.caseService.markImageReviewed(this.selectedCase.id, imageId);
    }
  }

  closeModal() {
    this.showModal = false;
  }
}
