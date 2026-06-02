import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Report } from '../../../core/models/report.model';
import { ReportService } from '../../../core/services/report.service';

@Component({
  selector: 'app-report-list',
  templateUrl: './report-list.component.html',
  styleUrls: ['./report-list.component.scss']
})
export class ReportListComponent implements OnInit {

  reports: Report[] = [];
  filteredReports: Report[] = [];

  displayedColumns: string[] = [
    'id',
    'title',
    'category',
    'generatedDate',
    'actions'
  ];

  constructor(
    private reportService: ReportService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {

    this.reports =
      this.reportService.getReports();

    this.filteredReports = [
      ...this.reports
    ];
  }

  search(event: KeyboardEvent): void {

    const value =
      (event.target as HTMLInputElement)
        .value
        .toLowerCase();

    this.filteredReports =
      this.reports.filter(
        report =>
          report.title
            .toLowerCase()
            .includes(value)
      );
  }

  viewReport(id: number): void {
    this.router.navigate([
      '/reports/details',
      id
    ]);
  }

  deleteReport(id: number): void {

    if (!confirm('Delete report?')) {
      return;
    }

    this.reportService.deleteReport(id);
    this.loadReports();
  }
}