import { createContext } from 'react';
import { Customer, Order } from '../types';

interface OrderTotals {
  totalCustomerPrice: number;
}

interface AppContextType {
  customers: Customer[];
  orders: Order[];
  addCustomer: (customer: Omit<Customer, 'id' | 'created_at' | 'updated_at'>) => void;
  addOrder: (order: Omit<Order, 'id' | 'created_at' | 'updated_at'>) => void;
  updateOrder: (order: Order) => void;
  updateCustomer: (customer: Customer) => void;
  deleteCustomer: (customerId: string) => void;
  deleteOrder: (orderId: string) => void;
  getCustomerById: (id: string) => Customer | undefined;
  getOrderTotals: (order: Order) => OrderTotals;
  resetData: () => Promise<void>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);