export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Customer {
  id: number;
  name: string;
  phone: string;
  outstandingBalance: number;
}

export interface Payment {
  id: number;
  amount: number;
  date: Date;
}

export interface Debt {
  id: number;
  customerId: number;
  billNumber: string;
  billItems: CartItem[];
  discount: number;
  billAmount: number; // This is the final total after discount and tax
  amountPaid: number;
  pendingAmount: number;
  date: Date;
  payments: Payment[];
}

export type PaymentMode = 'Cash' | 'Online/UPI' | 'Credit';

export interface Bill {
  id: number;
  billNumber: string;
  billItems: CartItem[];
  discount: number;
  subtotal: number;
  total: number;
  date: Date;
  paymentMode: PaymentMode;
  customerId?: number;
}