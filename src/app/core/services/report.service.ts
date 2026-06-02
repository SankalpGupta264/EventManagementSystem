import { Injectable } from '@angular/core';

import { Report } from '../models/report.model';
import { REPORTS_DATA } from '../../shared/constants/reports-data';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private reports: Report[] = [
    ...REPORTS_DATA
  ];

  getReports(): Report[] {
    return this.reports;
  }

  getReportById(id: number): Report | undefined {

    return this.reports.find(
      report => report.id === id
    );
  }

  createReport(report: Report): void {
    this.reports.push(report);
  }

  deleteReport(id: number): void {

    this.reports = this.reports.filter(
      report => report.id !== id
    );
  }
}