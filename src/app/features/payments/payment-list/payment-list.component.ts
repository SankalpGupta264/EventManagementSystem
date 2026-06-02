import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Payment } from '../../../core/models/payment.model';
import { PaymentService } from '../../../core/services/payment.service';

@Component({
  selector: 'app-payment-list',
  templateUrl: './payment-list.component.html',
  styleUrls: ['./payment-list.component.scss']
})
export class PaymentListComponent implements OnInit {

  payments: Payment[] = [];
  filteredPayments: Payment[] = [];

  displayedColumns: string[] = [
    'id',
    'amount',
    'paymentMethod',
    'status',
    'actions'
  ];

  constructor(
    private paymentService: PaymentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments(): void {

    this.payments =
      this.paymentService.getPayments();

    this.filteredPayments = [
      ...this.payments
    ];
  }

  search(event: KeyboardEvent): void {

    const value =
      (event.target as HTMLInputElement)
        .value
        .toLowerCase();

    this.filteredPayments =
      this.payments.filter(
        payment =>
          payment.paymentMethod
            .toLowerCase()
            .includes(value)
      );
  }

  createPayment(): void {
    this.router.navigate(['/payments/create']);
  }

  viewPayment(id: number): void {
    this.router.navigate(['/payments/details', id]);
  }

  editPayment(id: number): void {
    this.router.navigate(['/payments/edit', id]);
  }

  deletePayment(id: number): void {

    if (!confirm('Delete payment?')) {
      return;
    }

    this.paymentService.deletePayment(id);
    this.loadPayments();
  }
}