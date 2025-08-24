export enum OrderStatus {
  Pending = 'Pending',
  Processing = 'Processing',
  AtKaranfilTR = 'At Karanfil TR 🇹🇷',
  AtAramex = 'At Aramex',
  InStock = 'In Stock',
  Delivered = 'Delivered',
  Cancelled = 'Cancelled'
}

export interface Customer {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string; // Unique within the order
  brand: string;
  productName: string;
  productLink: string;
  productImageUrl: string;
  size: string;
  color: string;
  customerPrice: number;
  quantity: number;
  status: OrderStatus;
}

export interface Order {
  id:string;
  customer_id: string;
  products: Product[];
  notes?: string;
  created_at: string; // System-set, non-editable creation timestamp
  orderDate: string; // User-facing, editable order date
  karanfilDate?: string | null; // Date status changed to 'At Karanfil TR', editable
  updated_at: string;
}