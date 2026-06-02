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

import { Payment } from '../../../core/models/payment.model';
import { PaymentService } from '../../../core/services/payment.service';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.scss']
})
export class PaymentFormComponent implements OnInit {

  paymentForm!: FormGroup;

  isEditMode = false;
  paymentId!: number;

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.paymentForm = this.fb.group({
      clientId: ['', Validators.required],
      eventId: ['', Validators.required],
      amount: ['', Validators.required],
      paymentDate: ['', Validators.required],
      paymentMethod: ['', Validators.required],
      status: ['', Validators.required]
    });

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEditMode = true;
      this.paymentId = Number(id);

      const payment =
        this.paymentService.getPaymentById(
          this.paymentId
        );

      if (payment) {
        this.paymentForm.patchValue(payment);
      }
    }
  }

  onSubmit(): void {

    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode) {

      const updatedPayment: Payment = {
        id: this.paymentId,
        ...this.paymentForm.value
      };

      this.paymentService.updatePayment(
        updatedPayment
      );

    } else {

      const newPayment: Payment = {
        id: Date.now(),
        ...this.paymentForm.value
      };

      this.paymentService.createPayment(
        newPayment
      );
    }

    this.snackBar.open(
      `Payment ${
        this.isEditMode
          ? 'Updated'
          : 'Created'
      } Successfully`,
      'Close',
      { duration: 3000 }
    );

    this.router.navigate(['/payments']);
  }

  cancel(): void {
    this.router.navigate(['/payments']);
  }
}