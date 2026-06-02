import { Component, OnInit } from '@angular/core';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { Payment } from '../../../core/models/payment.model';
import { PaymentService } from '../../../core/services/payment.service';

@Component({
  selector: 'app-payment-details',
  templateUrl: './payment-details.component.html',
  styleUrls: ['./payment-details.component.scss']
})
export class PaymentDetailsComponent implements OnInit {

  payment?: Payment;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.payment =
      this.paymentService.getPaymentById(id);
  }

  editPayment(): void {

    this.router.navigate([
      '/payments/edit',
      this.payment?.id
    ]);
  }

  goBack(): void {

    this.router.navigate([
      '/payments'
    ]);
  }
}