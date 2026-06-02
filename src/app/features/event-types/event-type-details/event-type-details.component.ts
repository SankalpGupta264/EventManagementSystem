import { Component, OnInit } from '@angular/core';
import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { EventType } from '../../../core/models/event-type.model';
import { EventTypeService } from '../../../core/services/event-type.service';

@Component({
  selector: 'app-event-type-details',
  templateUrl: './event-type-details.component.html',
  styleUrls: ['./event-type-details.component.scss']
})
export class EventTypeDetailsComponent implements OnInit {

  eventType?: EventType;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventTypeService: EventTypeService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.eventType =
      this.eventTypeService.getEventTypeById(id);
  }

  editEventType(): void {

    this.router.navigate([
      '/event-types/edit',
      this.eventType?.id
    ]);
  }

  goBack(): void {

    this.router.navigate([
      '/event-types'
    ]);
  }
}