import React, { useState } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import CustomerList from './CustomerList';
import Modal from '../shared/Modal';
import CustomerForm from './CustomerForm';
import { PlusIcon } from '../shared/Icons';
import { Customer } from '../../types';
import ConfirmationModal from '../shared/ConfirmationModal';

const Customers: React.FC = () => {
    const { customers, deleteCustomer } = useAppContext();
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState<Customer | undefined>(undefined);
    const [deletingCustomer, setDeletingCustomer] = useState<Customer | undefined>(undefined);
    
    const handleOpenAddModal = () => {
        setEditingCustomer(undefined);
        setIsFormModalOpen(true);
    };

    const handleOpenEditModal = (customer: Customer) => {
        setEditingCustomer(customer);
        setIsFormModalOpen(true);
    };

    const handleCloseFormModal = () => {
        setIsFormModalOpen(false);
        setEditingCustomer(undefined);
    };
    
    const handleConfirmDelete = () => {
        if (deletingCustomer) {
            deleteCustomer(deletingCustomer.id);
            setDeletingCustomer(undefined);
        }
    };


    return (
        <div className="space-y-4">
             <div className="flex justify-end">
                 <button 
                    onClick={handleOpenAddModal}
                    className="bg-brand-gold text-brand-dark font-bold py-2 px-4 rounded-md hover:bg-amber-300 transition-colors flex items-center space-x-2"
                >
                    <PlusIcon />
                    <span>New Customer</span>
                </button>
            </div>
            <CustomerList 
                customers={customers} 
                onEdit={handleOpenEditModal} 
                onDelete={setDeletingCustomer}
            />
             <Modal 
                title={editingCustomer ? "Edit Customer" : "Add New Customer"} 
                isOpen={isFormModalOpen} 
                onClose={handleCloseFormModal}
            >
                <CustomerForm 
                    customer={editingCustomer}
                    closeModal={handleCloseFormModal} 
                />
            </Modal>
            <ConfirmationModal
                isOpen={!!deletingCustomer}
                onClose={() => setDeletingCustomer(undefined)}
                onConfirm={handleConfirmDelete}
                title="Delete Customer"
                message={`Are you sure you want to delete ${deletingCustomer?.name}? All associated orders will also be deleted. This action cannot be undone.`}
            />
        </div>
    );
};

export default Customers;