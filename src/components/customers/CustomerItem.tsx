import React from 'react';
import { Customer } from '../../types';
import { PhoneIcon, MailIcon, ChatBubbleIcon, PencilIcon, TrashIcon } from '../shared/Icons';

interface CustomerItemProps {
  customer: Customer;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

const CustomerItem: React.FC<CustomerItemProps> = ({ customer, onEdit, onDelete }) => {
  const formatPhoneNumberForWhatsApp = (phone: string) => {
    // Remove all non-digit characters
    return phone.replace(/\D/g, '');
  };

  const hasContactActions = customer.phone || customer.email;

  return (
    <div className="bg-gray-800 rounded-lg shadow-md p-4 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start">
            <h3 className="font-bold text-lg text-brand-gold mb-2">{customer.name}</h3>
            <div className="flex items-center space-x-2">
                <button onClick={() => onEdit(customer)} className="text-gray-400 hover:text-brand-gold">
                    <PencilIcon />
                </button>
                 <button onClick={() => onDelete(customer)} className="text-gray-400 hover:text-red-500">
                    <TrashIcon />
                </button>
            </div>
        </div>
        {customer.email && <p className="text-sm text-gray-300">{customer.email}</p>}
        {customer.phone && <p className="text-sm text-gray-400">{customer.phone}</p>}
      </div>
      {hasContactActions && (
        <div className="border-t border-gray-700 mt-4 pt-3 flex justify-end space-x-3">
            {customer.phone && (
              <a href={`tel:${customer.phone}`} title="Call" className="text-gray-400 hover:text-brand-gold transition-colors">
                  <PhoneIcon />
              </a>
            )}
            {customer.email && (
              <a href={`mailto:${customer.email}`} title="Email" className="text-gray-400 hover:text-brand-gold transition-colors">
                  <MailIcon />
              </a>
            )}
            {customer.phone && (
              <a href={`https://wa.me/${formatPhoneNumberForWhatsApp(customer.phone)}`} target="_blank" rel="noopener noreferrer" title="WhatsApp" className="text-gray-400 hover:text-brand-gold transition-colors">
                  <ChatBubbleIcon />
              </a>
            )}
        </div>
      )}
    </div>
  );
};

export default CustomerItem;