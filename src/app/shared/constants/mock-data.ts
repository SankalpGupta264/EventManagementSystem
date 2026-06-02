import { DashboardStats } from '../../core/models/dashboard-stats.model';
import { RecentEvent } from '../../core/models/recent-event.model';
import { UpcomingPayment } from '../../core/models/upcoming-payment.model';

export const DASHBOARD_STATS: DashboardStats = {
  totalEvents: 25,
  totalClients: 14,
  totalCrews: 8,
  totalRevenue: 75000
};

export const RECENT_EVENTS: RecentEvent[] = [
  {
    id: 1,
    name: 'Wedding Event',
    client: 'John Smith',
    date: '2025-07-10'
  },
  {
    id: 2,
    name: 'Corporate Conference',
    client: 'ABC Corporation',
    date: '2025-07-15'
  },
  {
    id: 3,
    name: 'Birthday Celebration',
    client: 'Emily Johnson',
    date: '2025-07-18'
  }
];

export const UPCOMING_PAYMENTS: UpcomingPayment[] = [
  {
    id: 1,
    client: 'John Smith',
    amount: 15000,
    dueDate: '2025-07-20'
  },
  {
    id: 2,
    client: 'ABC Corporation',
    amount: 25000,
    dueDate: '2025-07-22'
  }
];