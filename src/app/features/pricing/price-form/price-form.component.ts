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

import { Price } from '../../../core/models/price.model';
import { PriceService } from '../../../core/services/price.service';

@Component({
  selector: 'app-price-form',
  templateUrl: './price-form.component.html',
  styleUrls: ['./price-form.component.scss']
})
export class PriceFormComponent implements OnInit {

  priceForm!: FormGroup;

  isEditMode = false;
  priceId!: number;

  constructor(
    private fb: FormBuilder,
    private priceService: PriceService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.priceForm = this.fb.group({
      packageName: ['', Validators.required],
      amount: ['', Validators.required],
      description: ['', Validators.required]
    });

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEditMode = true;
      this.priceId = Number(id);

      const price =
        this.priceService.getPriceById(
          this.priceId
        );

      if (price) {
        this.priceForm.patchValue(price);
      }
    }
  }

  onSubmit(): void {

    if (this.priceForm.invalid) {
      this.priceForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode) {

      const updatedPrice: Price = {
        id: this.priceId,
        ...this.priceForm.value
      };

      this.priceService.updatePrice(
        updatedPrice
      );

    } else {

      const newPrice: Price = {
        id: Date.now(),
        ...this.priceForm.value
      };

      this.priceService.createPrice(
        newPrice
      );
    }

    this.snackBar.open(
      `Package ${
        this.isEditMode
          ? 'Updated'
          : 'Created'
      } Successfully`,
      'Close',
      { duration: 3000 }
    );

    this.router.navigate(['/pricing']);
  }

  cancel(): void {
    this.router.navigate(['/pricing']);
  }
}