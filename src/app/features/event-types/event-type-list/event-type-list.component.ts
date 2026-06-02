import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { EventType } from '../../../core/models/event-type.model';
import { EventTypeService } from '../../../core/services/event-type.service';

@Component({
  selector: 'app-event-type-list',
  templateUrl: './event-type-list.component.html',
  styleUrls: ['./event-type-list.component.scss']
})
export class EventTypeListComponent
  implements OnInit {

  eventTypes: EventType[] = [];
  filteredEventTypes: EventType[] = [];

  displayedColumns: string[] = [
    'id',
    'name',
    'description',
    'actions'
  ];

  constructor(
    private eventTypeService: EventTypeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEventTypes();
  }

  loadEventTypes(): void {

    this.eventTypes =
      this.eventTypeService.getEventTypes();

    this.filteredEventTypes = [
      ...this.eventTypes
    ];
  }

  search(event: KeyboardEvent): void {

    const value =
      (event.target as HTMLInputElement)
        .value
        .toLowerCase();

    this.filteredEventTypes =
      this.eventTypes.filter(
        eventType =>
          eventType.name
            .toLowerCase()
            .includes(value)
      );
  }

  createEventType(): void {
    this.router.navigate([
      '/event-types/create'
    ]);
  }

  viewEventType(id: number): void {
    this.router.navigate([
      '/event-types/details',
      id
    ]);
  }

  editEventType(id: number): void {
    this.router.navigate([
      '/event-types/edit',
      id
    ]);
  }

  deleteEventType(id: number): void {

    if (
      !confirm(
        'Delete this event type?'
      )
    ) {
      return;
    }

    this.eventTypeService
      .deleteEventType(id);

    this.loadEventTypes();
  }
}