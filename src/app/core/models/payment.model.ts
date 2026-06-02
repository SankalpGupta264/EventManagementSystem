export interface Payment {
  id: number;
  clientId: number;
  eventId: number;
  amount: number;
  paymentDate: Date;
  paymentMethod: string;
  status: string;
}