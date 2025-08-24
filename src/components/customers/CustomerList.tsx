import React from 'react';
import { Customer } from '../../types';
import CustomerItem from './CustomerItem';

interface CustomerListProps {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

const CustomerList: React.FC<CustomerListProps> = ({ customers, onEdit, onDelete }) => {
  if (customers.length === 0) {
    return <p className="text-center text-gray-400 mt-8">No customers found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {customers.map(customer => (
        <CustomerItem key={customer.id} customer={customer} onEdit={onEdit} onDelete={onDelete}/>
      ))}
    </div>
  );
};

export default CustomerList;