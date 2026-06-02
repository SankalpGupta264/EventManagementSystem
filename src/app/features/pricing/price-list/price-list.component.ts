import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Price } from '../../../core/models/price.model';
import { PriceService } from '../../../core/services/price.service';

@Component({
  selector: 'app-price-list',
  templateUrl: './price-list.component.html',
  styleUrls: ['./price-list.component.scss']
})
export class PriceListComponent implements OnInit {

  prices: Price[] = [];
  filteredPrices: Price[] = [];

  displayedColumns: string[] = [
    'id',
    'packageName',
    'amount',
    'actions'
  ];

  constructor(
    private priceService: PriceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPrices();
  }

  loadPrices(): void {

    this.prices =
      this.priceService.getPrices();

    this.filteredPrices = [
      ...this.prices
    ];
  }

  search(event: KeyboardEvent): void {

    const value =
      (event.target as HTMLInputElement)
        .value
        .toLowerCase();

    this.filteredPrices =
      this.prices.filter(
        price =>
          price.packageName
            .toLowerCase()
            .includes(value)
      );
  }

  createPrice(): void {
    this.router.navigate([
      '/pricing/create'
    ]);
  }

  viewPrice(id: number): void {
    this.router.navigate([
      '/pricing/details',
      id
    ]);
  }

  editPrice(id: number): void {
    this.router.navigate([
      '/pricing/edit',
      id
    ]);
  }

  deletePrice(id: number): void {

    if (!confirm('Delete this package?')) {
      return;
    }

    this.priceService.deletePrice(id);
    this.loadPrices();
  }
}