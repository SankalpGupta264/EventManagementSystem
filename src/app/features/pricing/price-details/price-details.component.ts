import { Component, OnInit } from '@angular/core';
import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { Price } from '../../../core/models/price.model';
import { PriceService } from '../../../core/services/price.service';

@Component({
  selector: 'app-price-details',
  templateUrl: './price-details.component.html',
  styleUrls: ['./price-details.component.scss']
})
export class PriceDetailsComponent implements OnInit {

  price?: Price;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private priceService: PriceService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.price =
      this.priceService.getPriceById(id);
  }

  editPrice(): void {

    this.router.navigate([
      '/pricing/edit',
      this.price?.id
    ]);
  }

  goBack(): void {

    this.router.navigate([
      '/pricing'
    ]);
  }
}