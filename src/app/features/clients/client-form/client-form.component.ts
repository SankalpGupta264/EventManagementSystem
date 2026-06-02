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

import { Client } from '../../../core/models/client.model';
import { ClientService } from '../../../core/services/client.service';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.scss']
})
export class ClientFormComponent implements OnInit {

  clientForm!: FormGroup;

  isEditMode = false;
  clientId!: number;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.clientForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      contactNumber: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEditMode = true;
      this.clientId = Number(id);

      const client =
        this.clientService.getClientById(this.clientId);

      if (client) {
        this.clientForm.patchValue(client);
      }
    }
  }

  onSubmit(): void {

    if (this.clientForm.invalid) {
      this.clientForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode) {

      const updatedClient: Client = {
        id: this.clientId,
        ...this.clientForm.value
      };

      this.clientService.updateClient(updatedClient);

      this.snackBar.open(
        'Client updated successfully',
        'Close',
        { duration: 3000 }
      );

    } else {

      const newClient: Client = {
        id: Date.now(),
        ...this.clientForm.value
      };

      this.clientService.createClient(newClient);

      this.snackBar.open(
        'Client created successfully',
        'Close',
        { duration: 3000 }
      );
    }

    this.router.navigate(['/clients']);
  }

  cancel(): void {
    this.router.navigate(['/clients']);
  }
}