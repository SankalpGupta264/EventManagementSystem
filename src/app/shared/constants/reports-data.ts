import { Report } from '../../core/models/report.model';

export const REPORTS_DATA: Report[] = [
  {
    id: 1,
    title: 'Monthly Revenue',
    generatedDate: new Date(),
    category: 'Finance',
    description: 'Monthly revenue summary'
  },
  {
    id: 2,
    title: 'Upcoming Events',
    generatedDate: new Date(),
    category: 'Events',
    description: 'Upcoming events report'
  }
];