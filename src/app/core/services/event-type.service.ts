import { Injectable } from '@angular/core';

import { EventType } from '../models/event-type.model';
import { EVENT_TYPES_DATA } from '../../shared/constants/event-types-data';

@Injectable({
  providedIn: 'root'
})
export class EventTypeService {

  private eventTypes: EventType[] = [
    ...EVENT_TYPES_DATA
  ];

  getEventTypes(): EventType[] {
    return this.eventTypes;
  }

  getEventTypeById(
    id: number
  ): EventType | undefined {

    return this.eventTypes.find(
      eventType => eventType.id === id
    );
  }

  createEventType(
    eventType: EventType
  ): void {

    this.eventTypes.push(eventType);
  }

  updateEventType(
    updatedEventType: EventType
  ): void {

    const index =
      this.eventTypes.findIndex(
        eventType =>
          eventType.id === updatedEventType.id
      );

    if (index !== -1) {
      this.eventTypes[index] =
        updatedEventType;
    }
  }

  deleteEventType(id: number): void {

    this.eventTypes =
      this.eventTypes.filter(
        eventType =>
          eventType.id !== id
      );
  }
}