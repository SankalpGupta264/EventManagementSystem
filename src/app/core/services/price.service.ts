import { Injectable } from '@angular/core';

import { Price } from '../models/price.model';
import { PRICING_DATA } from '../../shared/constants/pricing-data';

@Injectable({
  providedIn: 'root'
})
export class PriceService {

  private prices: Price[] = [...PRICING_DATA];

  getPrices(): Price[] {
    return this.prices;
  }

  getPriceById(id: number): Price | undefined {
    return this.prices.find(
      price => price.id === id
    );
  }

  createPrice(price: Price): void {
    this.prices.push(price);
  }

  updatePrice(updatedPrice: Price): void {

    const index = this.prices.findIndex(
      price => price.id === updatedPrice.id
    );

    if (index !== -1) {
      this.prices[index] = updatedPrice;
    }
  }

  deletePrice(id: number): void {

    this.prices = this.prices.filter(
      price => price.id !== id
    );
  }
}