import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

import { EventService } from '../../../core/services/event.service';

import { CLIENTS_DATA } from '../../../shared/constants/clients-data';
import { EVENT_TYPES_DATA } from '../../../shared/constants/event-types-data';
import { PRICING_DATA } from '../../../shared/constants/pricing-data';
import { STATUS_OPTIONS } from '../../../shared/constants/status-options';
import { ActivatedRoute } from '@angular/router';
import { Event } from '../../../core/models/event.model';

@Component({
  selector: 'app-event-form',
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.scss']
})
export class EventFormComponent implements OnInit {

  eventForm!: FormGroup;

  clients = CLIENTS_DATA;
  eventTypes = EVENT_TYPES_DATA;
  pricingPackages = PRICING_DATA;
  statuses = STATUS_OPTIONS;
  isEditMode = false;
  eventId!: number;

  constructor(
  private fb: FormBuilder,
  private eventService: EventService,
  private snackBar: MatSnackBar,
  private router: Router,
  private route: ActivatedRoute
) {}

  ngOnInit(): void {

    this.eventForm = this.fb.group({
      name: ['', Validators.required],
      clientId: ['', Validators.required],
      eventTypeId: ['', Validators.required],
      priceId: ['', Validators.required],
      eventDate: ['', Validators.required],
      venue: ['', Validators.required],
      status: ['', Validators.required]
    });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {

      this.isEditMode = true;
      this.eventId = Number(id);

      const event =
        this.eventService.getEventById(this.eventId);

      if (event) {
        this.eventForm.patchValue(event);
      }
    }
  }

  onSubmit(): void {

    if (this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode) {

      const updatedEvent: Event = {
        id: this.eventId,
        ...this.eventForm.value
      };

      this.eventService.updateEvent(updatedEvent);

      this.snackBar.open(
        'Event updated successfully',
        'Close',
        { duration: 3000 }
      );

    } else {

      const newEvent: Event = {
        id: Date.now(),
        ...this.eventForm.value
      };

      this.eventService.createEvent(newEvent);

      this.snackBar.open(
        'Event created successfully',
        'Close',
        { duration: 3000 }
      );
    }

    this.router.navigate(['/events']);
  }

  cancel(): void {
    this.router.navigate(['/events']);
  }
}