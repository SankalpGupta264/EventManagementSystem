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

import { Crew } from '../../../core/models/crew.model';
import { CrewService } from '../../../core/services/crew.service';

@Component({
  selector: 'app-crew-form',
  templateUrl: './crew-form.component.html',
  styleUrls: ['./crew-form.component.scss']
})
export class CrewFormComponent implements OnInit {

  crewForm!: FormGroup;

  isEditMode = false;
  crewId!: number;

  constructor(
    private fb: FormBuilder,
    private crewService: CrewService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.crewForm = this.fb.group({
      name: ['', Validators.required],
      role: ['', Validators.required],
      contactNumber: ['', Validators.required],
      availability: [true]
    });

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEditMode = true;
      this.crewId = Number(id);

      const crew =
        this.crewService.getCrewById(
          this.crewId
        );

      if (crew) {
        this.crewForm.patchValue(crew);
      }
    }
  }

  onSubmit(): void {

    if (this.crewForm.invalid) {
      this.crewForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode) {

      const updatedCrew: Crew = {
        id: this.crewId,
        ...this.crewForm.value
      };

      this.crewService.updateCrew(
        updatedCrew
      );

    } else {

      const newCrew: Crew = {
        id: Date.now(),
        ...this.crewForm.value
      };

      this.crewService.createCrew(
        newCrew
      );
    }

    this.snackBar.open(
      `Crew ${
        this.isEditMode
          ? 'Updated'
          : 'Created'
      } Successfully`,
      'Close',
      { duration: 3000 }
    );

    this.router.navigate(['/crews']);
  }

  cancel(): void {
    this.router.navigate(['/crews']);
  }
}