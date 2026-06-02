import { Injectable } from '@angular/core';

import { Payment } from '../models/payment.model';
import { PAYMENTS_DATA } from '../../shared/constants/payments-data';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private payments: Payment[] = [
    ...PAYMENTS_DATA
  ];

  getPayments(): Payment[] {
    return this.payments;
  }

  getPaymentById(
    id: number
  ): Payment | undefined {

    return this.payments.find(
      payment => payment.id === id
    );
  }

  createPayment(
    payment: Payment
  ): void {

    this.payments.push(payment);
  }

  updatePayment(
    updatedPayment: Payment
  ): void {

    const index =
      this.payments.findIndex(
        payment =>
          payment.id === updatedPayment.id
      );

    if (index !== -1) {
      this.payments[index] =
        updatedPayment;
    }
  }

  deletePayment(id: number): void {

    this.payments =
      this.payments.filter(
        payment =>
          payment.id !== id
      );
  }
}