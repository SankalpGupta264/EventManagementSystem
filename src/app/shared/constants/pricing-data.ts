import { Price } from '../../core/models/price.model';

export const PRICING_DATA: Price[] = [
  {
    id: 1,
    packageName: 'Basic',
    amount: 10000,
    description: 'Basic Package'
  },
  {
    id: 2,
    packageName: 'Premium',
    amount: 25000,
    description: 'Premium Package'
  },
  {
    id: 3,
    packageName: 'Luxury',
    amount: 50000,
    description: 'Luxury Package'
  }
];