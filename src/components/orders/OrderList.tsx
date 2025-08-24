import React from 'react';
import { Order } from '../../types';
import OrderItem from './OrderItem';

interface OrderListProps {
  orders: Order[];
  onView: (order: Order) => void;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
}

const OrderList: React.FC<OrderListProps> = ({ orders, onView, onEdit, onDelete }) => {
  if (orders.length === 0) {
    return <p className="text-center text-gray-400 mt-8">No orders found.</p>;
  }

  return (
    <div className="space-y-3">
      {orders.map(order => (
        <OrderItem key={order.id} order={order} onView={onView} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default OrderList;