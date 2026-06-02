export interface Event {
  id: number;
  name: string;
  clientId: number;
  eventTypeId: number;
  priceId: number;
  eventDate: Date;
  venue: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
}