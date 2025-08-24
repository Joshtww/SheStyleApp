import React, { useState, useEffect } from 'react';
import { Customer } from '../../types';
import { useAppContext } from '../../hooks/useAppContext';

interface CustomerFormProps {
    customer?: Customer;
    closeModal: () => void;
}

const CustomerForm: React.FC<CustomerFormProps> = ({ customer, closeModal }) => {
    const { addCustomer, updateCustomer } = useAppContext();

    const getInitialState = () => ({
        name: customer?.name || '',
        email: customer?.email || '',
        phone: customer?.phone || '',
    });

    const [formData, setFormData] = useState(getInitialState());

    useEffect(() => {
        setFormData(getInitialState());
    }, [customer]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (customer) {
            updateCustomer({ ...customer, ...formData });
        } else {
            addCustomer(formData);
        }
        closeModal();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-300">Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 w-full bg-gray-700 text-white rounded p-2 border border-gray-600" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-300">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 w-full bg-gray-700 text-white rounded p-2 border border-gray-600" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-300">Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="mt-1 w-full bg-gray-700 text-white rounded p-2 border border-gray-600" />
            </div>
            <div className="flex justify-end space-x-3">
                <button type="button" onClick={closeModal} className="bg-gray-600 text-white font-bold py-2 px-4 rounded hover:bg-gray-500">Cancel</button>
                <button type="submit" className="bg-brand-gold text-brand-dark font-bold py-2 px-4 rounded hover:bg-amber-300">Save Customer</button>
            </div>
        </form>
    );
};

export default CustomerForm;