import { Product, Customer } from './types';

export const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Parle-G Biscuits', price: 10, imageUrl: 'https://picsum.photos/seed/parleg/400/300', category: 'Biscuits', stock: 150 },
  { id: 2, name: 'Amul Milk (1L)', price: 55, imageUrl: 'https://picsum.photos/seed/amulmilk/400/300', category: 'Dairy', stock: 50 },
  { id: 3, name: 'Tata Salt (1kg)', price: 25, imageUrl: 'https://picsum.photos/seed/tatasalt/400/300', category: 'Staples', stock: 8 },
  { id: 4, name: 'Fortune Sunflower Oil (1L)', price: 150, imageUrl: 'https://picsum.photos/seed/fortunesunflower/400/300', category: 'Oils', stock: 40 },
  { id: 5, name: 'Aashirvaad Atta (5kg)', price: 250, imageUrl: 'https://picsum.photos/seed/aashirvaadatta/400/300', category: 'Staples', stock: 5 },
  { id: 6, name: 'Taj Mahal Tea (250g)', price: 140, imageUrl: 'https://picsum.photos/seed/tajmahaltea/400/300', category: 'Beverages', stock: 60 },
  { id: 7, name: 'Maggi Noodles', price: 12, imageUrl: 'https://picsum.photos/seed/maggi/400/300', category: 'Snacks', stock: 200 },
  { id: 8, name: 'Colgate Toothpaste (100g)', price: 60, imageUrl: 'https://picsum.photos/seed/colgate/400/300', category: 'Personal Care', stock: 9 },
  { id: 9, name: 'Lifebuoy Soap', price: 30, imageUrl: 'https://picsum.photos/seed/lifebuoy/400/300', category: 'Personal Care', stock: 120 },
  { id: 10, name: 'Surf Excel (1kg)', price: 220, imageUrl: 'https://picsum.photos/seed/surfexcel/400/300', category: 'Household', stock: 25 },
  { id: 11, name: 'Onion (1kg)', price: 40, imageUrl: 'https://picsum.photos/seed/onion/400/300', category: 'Vegetables', stock: 90 },
  { id: 12, name: 'Tomato (1kg)', price: 35, imageUrl: 'https://picsum.photos/seed/tomato/400/300', category: 'Vegetables', stock: 0 },
  { id: 13, name: 'Lays Chips', price: 20, imageUrl: 'https://picsum.photos/seed/lays/400/300', category: 'Snacks', stock: 180 },
  { id: 14, name: 'Cadbury Dairy Milk', price: 45, imageUrl: 'https://picsum.photos/seed/dairymilk/400/300', category: 'Snacks', stock: 100 },
  { id: 15, name: 'Coca-Cola (750ml)', price: 40, imageUrl: 'https://picsum.photos/seed/cocacola/400/300', category: 'Beverages', stock: 70 },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 1, name: 'Mr. Sharma', phone: '9876543210', outstandingBalance: 0 },
  { id: 2, name: 'Anjali Gupta', phone: '9123456780', outstandingBalance: 0 },
];

export const STORE_NAME = "Yashwanti Kirana Store";
export const UPI_ID = "your-upi-id@okhdfcbank"; // Replace with your actual UPI ID
export const LOW_STOCK_THRESHOLD = 10;