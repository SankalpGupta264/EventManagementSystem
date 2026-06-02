import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { MatSnackBar } from '@angular/material/snack-bar';

import { EventType } from '../../../core/models/event-type.model';
import { EventTypeService } from '../../../core/services/event-type.service';

@Component({
  selector: 'app-event-type-form',
  templateUrl: './event-type-form.component.html',
  styleUrls: ['./event-type-form.component.scss']
})
export class EventTypeFormComponent implements OnInit {

  eventTypeForm!: FormGroup;

  isEditMode = false;
  eventTypeId!: number;

  constructor(
    private fb: FormBuilder,
    private eventTypeService: EventTypeService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.eventTypeForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required]
    });

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEditMode = true;
      this.eventTypeId = Number(id);

      const eventType =
        this.eventTypeService.getEventTypeById(
          this.eventTypeId
        );

      if (eventType) {
        this.eventTypeForm.patchValue(eventType);
      }
    }
  }

  onSubmit(): void {

    if (this.eventTypeForm.invalid) {
      this.eventTypeForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode) {

      const updatedEventType: EventType = {
        id: this.eventTypeId,
        ...this.eventTypeForm.value
      };

      this.eventTypeService.updateEventType(
        updatedEventType
      );

    } else {

      const newEventType: EventType = {
        id: Date.now(),
        ...this.eventTypeForm.value
      };

      this.eventTypeService.createEventType(
        newEventType
      );
    }

    this.snackBar.open(
      `Event Type ${
        this.isEditMode
          ? 'Updated'
          : 'Created'
      } Successfully`,
      'Close',
      { duration: 3000 }
    );

    this.router.navigate([
      '/event-types'
    ]);
  }

  cancel(): void {

    this.router.navigate([
      '/event-types'
    ]);
  }
}