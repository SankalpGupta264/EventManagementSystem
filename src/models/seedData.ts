import { DatasetMap, Entity, Section } from './types';

export const statusOptions = ['Upcoming', 'Completed', 'Cancelled'];

export const initialEvents: Entity[] = [
  { id: 1, name: 'Wedding Event', clientId: 1, eventTypeId: 1, priceId: 1, eventDate: '2025-07-10', venue: 'Grand Palace', status: 'Upcoming' },
  { id: 2, name: 'Corporate Conference', clientId: 2, eventTypeId: 2, priceId: 2, eventDate: '2025-07-15', venue: 'Convention Center', status: 'Completed' },
  { id: 3, name: 'Birthday Celebration', clientId: 3, eventTypeId: 3, priceId: 3, eventDate: '2025-07-18', venue: 'City Banquet Hall', status: 'Upcoming' }
];

export const initialClients: Entity[] = [
  { id: 1, name: 'John Smith', address: 'Bhubaneswar', contactNumber: '9876543210', email: 'john@example.com' },
  { id: 2, name: 'ABC Corporation', address: 'Cuttack', contactNumber: '9123456780', email: 'contact@abc.com' }
];

export const initialCrews: Entity[] = [
  { id: 1, name: 'Rahul Kumar', role: 'Photographer', contactNumber: '9876543210', availability: true },
  { id: 2, name: 'Aman Singh', role: 'Decorator', contactNumber: '9876543211', availability: false },
  { id: 3, name: 'Priya Sharma', role: 'Coordinator', contactNumber: '9876543212', availability: true }
];

export const initialEventTypes: Entity[] = [
  { id: 1, name: 'Wedding', description: 'Wedding Ceremony' },
  { id: 2, name: 'Corporate', description: 'Corporate Conference' },
  { id: 3, name: 'Birthday', description: 'Birthday Celebration' }
];

export const initialPricing: Entity[] = [
  { id: 1, packageName: 'Basic', amount: 10000, description: 'Basic Package' },
  { id: 2, packageName: 'Premium', amount: 25000, description: 'Premium Package' },
  { id: 3, packageName: 'Luxury', amount: 50000, description: 'Luxury Package' }
];

export const initialPayments: Entity[] = [
  { id: 1, clientId: 1, eventId: 1, amount: 15000, paymentDate: '2025-07-10', paymentMethod: 'Cash', status: 'Paid' },
  { id: 2, clientId: 2, eventId: 2, amount: 25000, paymentDate: '2025-07-15', paymentMethod: 'UPI', status: 'Pending' }
];

export const initialReports: Entity[] = [
  { id: 1, title: 'Monthly Revenue', generatedDate: '2026-06-09', category: 'Finance', description: 'Monthly revenue summary' },
  { id: 2, title: 'Upcoming Events', generatedDate: '2026-06-09', category: 'Events', description: 'Upcoming events report' }
];

export const initialDatasets: DatasetMap = {
  dashboard: [],
  events: initialEvents,
  clients: initialClients,
  crews: initialCrews,
  eventTypes: initialEventTypes,
  pricing: initialPricing,
  payments: initialPayments,
  reports: initialReports
};

export const emptyRecord: Record<Section, Entity> = {
  dashboard: {},
  events: { name: '', clientId: 1, eventTypeId: 1, priceId: 1, eventDate: '', venue: '', status: 'Upcoming' },
  clients: { name: '', address: '', contactNumber: '', email: '' },
  crews: { name: '', role: '', contactNumber: '', availability: true },
  eventTypes: { name: '', description: '' },
  pricing: { packageName: '', amount: 0, description: '' },
  payments: { clientId: 1, eventId: 1, amount: 0, paymentDate: '', paymentMethod: 'Cash', status: 'Pending' },
  reports: { title: '', generatedDate: '2026-06-09', category: '', description: '' }
};
