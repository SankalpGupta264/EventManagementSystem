import { Payment } from '../../core/models/payment.model';

export const PAYMENTS_DATA: Payment[] = [
  {
    id: 1,
    clientId: 1,
    eventId: 1,
    amount: 15000,
    paymentDate: new Date('2025-07-10'),
    paymentMethod: 'Cash',
    status: 'Paid'
  },
  {
    id: 2,
    clientId: 2,
    eventId: 2,
    amount: 25000,
    paymentDate: new Date('2025-07-15'),
    paymentMethod: 'UPI',
    status: 'Pending'
  }
];