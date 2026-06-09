import { Role, Section, SectionMeta } from './types';

export const menuByRole: Record<Role, Section[]> = {
  admin: ['dashboard', 'events', 'clients', 'crews', 'eventTypes', 'pricing', 'payments', 'reports'],
  manager: ['dashboard', 'events', 'clients', 'reports']
};

export const sectionMeta: Record<Section, SectionMeta> = {
  dashboard: { label: 'Dashboard', description: 'Live event operations overview' },
  events: { label: 'Events', description: 'Plan, edit, and monitor booked events' },
  clients: { label: 'Clients', description: 'Client contact and account records' },
  crews: { label: 'Crews', description: 'Crew assignments and availability' },
  eventTypes: { label: 'Event Types', description: 'Reusable categories for event planning' },
  pricing: { label: 'Pricing', description: 'Packages and event rate cards' },
  payments: { label: 'Payments', description: 'Collections, dues, and payment methods' },
  reports: { label: 'Reports', description: 'Business summaries and generated reports' }
};

export const tableColumns: Record<Section, string[]> = {
  dashboard: [],
  events: ['name', 'venue', 'eventDate', 'status'],
  clients: ['name', 'email', 'contactNumber', 'address'],
  crews: ['name', 'role', 'contactNumber', 'availability'],
  eventTypes: ['name', 'description'],
  pricing: ['packageName', 'amount', 'description'],
  payments: ['clientId', 'eventId', 'amount', 'paymentDate', 'status'],
  reports: ['title', 'category', 'generatedDate', 'description']
};
