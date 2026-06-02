import { Event } from '../../core/models/event.model';

export const EVENTS_DATA: Event[] = [
  {
    id: 1,
    name: 'Wedding Event',
    clientId: 1,
    eventTypeId: 1,
    priceId: 1,
    eventDate: new Date('2025-07-10'),
    venue: 'Grand Palace',
    status: 'Upcoming'
  },
  {
    id: 2,
    name: 'Corporate Conference',
    clientId: 2,
    eventTypeId: 2,
    priceId: 2,
    eventDate: new Date('2025-07-15'),
    venue: 'Convention Center',
    status: 'Completed'
  },
  {
    id: 3,
    name: 'Birthday Celebration',
    clientId: 3,
    eventTypeId: 3,
    priceId: 3,
    eventDate: new Date('2025-07-18'),
    venue: 'City Banquet Hall',
    status: 'Upcoming'
  }
];