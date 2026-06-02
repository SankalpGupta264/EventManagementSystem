import { Injectable } from '@angular/core';

import {
  DASHBOARD_STATS,
  RECENT_EVENTS,
  UPCOMING_PAYMENTS
} from '../../shared/constants/mock-data';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  getStats() {
    return DASHBOARD_STATS;
  }

  getRecentEvents() {
    return RECENT_EVENTS;
  }

  getUpcomingPayments() {
    return UPCOMING_PAYMENTS;
  }
}