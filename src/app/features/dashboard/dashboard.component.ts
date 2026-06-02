import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  stats: any;
  recentEvents: any[] = [];
  upcomingPayments: any[] = [];

  constructor(
    private dashboardService: DashboardService
  ) {}

  ngOnInit(): void {
    this.stats = this.dashboardService.getStats();

    this.recentEvents =
      this.dashboardService.getRecentEvents();

    this.upcomingPayments =
      this.dashboardService.getUpcomingPayments();
  }
}