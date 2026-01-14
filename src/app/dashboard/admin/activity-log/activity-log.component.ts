import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivityLogService, ActivityEntry } from '../services/activity-log.service';

@Component({
  selector: 'app-activity-log',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity-log.component.html',
  styleUrl: './activity-log.component.scss'
})
export class ActivityLogComponent implements OnInit {
  entries: ActivityEntry[] = [];

  constructor(private log: ActivityLogService) {}

  ngOnInit() {
    this.entries = this.log.list();
  }

  clear() {
    if (!confirm('Clear activity log?')) return;
    this.log.clear();
    this.entries = [];
  }
}
