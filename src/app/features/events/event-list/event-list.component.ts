import { Component, OnInit } from '@angular/core';
import { Event } from '../../../core/models/event.model';
import { EventService } from '../../../core/services/event.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.scss']
})
export class EventListComponent implements OnInit {

  events: Event[] = [];
  filteredEvents: Event[] = [];

  displayedColumns: string[] = [
    'id',
    'name',
    'venue',
    'eventDate',
    'status',
    'actions'
  ];

  constructor(
    private eventService: EventService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.events = this.eventService.getEvents();
    this.filteredEvents = [...this.events];
  }

  search(event: KeyboardEvent): void {
    const value = (event.target as HTMLInputElement)
      .value
      .toLowerCase();

    this.filteredEvents = this.events.filter(
      e =>
        e.name.toLowerCase().includes(value) ||
        e.venue.toLowerCase().includes(value)
    );
  }

  deleteEvent(id: number): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this event?'
    );

    if (!confirmDelete) return;

    this.eventService.deleteEvent(id);
    this.loadEvents();
  }

  goToCreateEvent(): void {
    this.router.navigate(['/events/create']);
  }

  viewEvent(id: number): void {
    this.router.navigate(['/events/details', id]);
  }

  editEvent(id: number): void {
    this.router.navigate(['/events/edit', id]);
  }
}