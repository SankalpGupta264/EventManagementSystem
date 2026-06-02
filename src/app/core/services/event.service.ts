import { Injectable } from '@angular/core';
import { Event } from '../models/event.model';
import { EVENTS_DATA } from '../../shared/constants/events-data';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private events: Event[] = [...EVENTS_DATA];

  getEvents(): Event[] {
    return this.events;
  }

  getEventById(id: number): Event | undefined {
    return this.events.find(event => event.id === id);
  }

  createEvent(event: Event): void {
    this.events.push(event);
  }

  updateEvent(updatedEvent: Event): void {
    const index = this.events.findIndex(
      e => e.id === updatedEvent.id
    );

    if (index !== -1) {
      this.events[index] = updatedEvent;
    }
  }

  deleteEvent(id: number): void {
    this.events = this.events.filter(
      event => event.id !== id
    );
  }
}