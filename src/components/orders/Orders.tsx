import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import OrderList from './OrderList';
import Modal from '../shared/Modal';
import OrderForm from './OrderForm';
import { PlusIcon, SearchIcon, XIcon } from '../shared/Icons';
import { Order } from '../../types';
import ConfirmationModal from '../shared/ConfirmationModal';
import OrderDetailsModal from './OrderDetailsModal';

const Orders: React.FC = () => {
    const { orders, deleteOrder } = useAppContext();
    const [searchTerm, setSearchTerm] = useState('');
    const [isSearchVisible, setIsSearchVisible] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState<string>('');
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [editingOrder, setEditingOrder] = useState<Order | undefined>(undefined);
    const [deletingOrder, setDeletingOrder] = useState<Order | undefined>(undefined);
    const [viewingOrder, setViewingOrder] = useState<Order | undefined>(undefined);

    const { currentMonth, previousMonth } = useMemo(() => {
        const now = new Date();
        const y = now.getFullYear();
        const m = now.getMonth(); // 0-11

        const current = {
            key: `${y}-${String(m + 1).padStart(2, '0')}`,
            label: now.toLocaleString('default', { month: 'long' })
        };

        const prevDate = new Date(y, m - 1, 1);
        const prevY = prevDate.getFullYear();
        const prevM = prevDate.getMonth();
        const previous = {
            key: `${prevY}-${String(prevM + 1).padStart(2, '0')}`,
            label: prevDate.toLocaleString('default', { month: 'long' })
        };
        
        return { currentMonth: current, previousMonth: previous };
    }, []);

    const monthOptions = useMemo(() => {
        if (!orders || orders.length === 0) return [];
        
        const months = new Set<string>();
        orders.forEach(order => {
            const date = new Date(order.orderDate);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            months.add(monthKey);
        });

        return Array.from(months)
            .sort((a, b) => b.localeCompare(a)) // Sort descending
            .map(monthKey => {
                const [year, month] = monthKey.split('-');
                const date = new Date(parseInt(year), parseInt(month) - 1);
                return {
                    value: monthKey,
                    label: date.toLocaleString('default', { month: 'long', year: 'numeric' })
                };
            });
    }, [orders]);

    const filteredOrders = useMemo(() => {
        let filtered = orders;

        if (selectedMonth) {
            filtered = filtered.filter(order => {
                const orderDate = new Date(order.orderDate);
                const orderMonthKey = `${orderDate.getFullYear()}-${String(orderDate.getMonth() + 1).padStart(2, '0')}`;
                return orderMonthKey === selectedMonth;
            });
        }
        
        if (searchTerm) {
            const lowercasedTerm = searchTerm.toLowerCase();
            filtered = filtered.filter(order =>
                order.products.some(p => 
                    p.productName.toLowerCase().includes(lowercasedTerm) ||
                    p.brand.toLowerCase().includes(lowercasedTerm)
                )
            );
        }

        return filtered;
    }, [orders, searchTerm, selectedMonth]);

    const handleOpenAddModal = () => {
        setEditingOrder(undefined);
        setIsFormModalOpen(true);
    };

    const handleOpenEditModal = (order: Order) => {
        setEditingOrder(order);
        setIsFormModalOpen(true);
    };

    const handleCloseFormModal = () => {
        setIsFormModalOpen(false);
        setEditingOrder(undefined);
    };

    const handleConfirmDelete = () => {
        if (deletingOrder) {
            deleteOrder(deletingOrder.id);
            setDeletingOrder(undefined);
        }
    };

    const getButtonClasses = (monthKey: string) => {
        const baseClasses = "py-2 px-4 rounded-md text-sm font-semibold transition-colors";
        if (selectedMonth === monthKey) {
            return `${baseClasses} bg-brand-gold text-brand-dark`;
        }
        return `${baseClasses} bg-gray-700 text-white hover:bg-gray-600`;
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                 <div className="w-full sm:w-auto flex-grow flex flex-col sm:flex-row items-center gap-4 flex-wrap">
                    {isSearchVisible ? (
                        <div className="flex items-center bg-gray-700 rounded-md focus-within:ring-2 focus-within:ring-brand-gold w-full sm:max-w-xs">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="bg-transparent text-white placeholder-gray-400 py-2 px-4 w-full focus:outline-none"
                                autoFocus
                            />
                            <button
                                onClick={() => { setIsSearchVisible(false); setSearchTerm(''); }}
                                className="text-gray-400 hover:text-white p-2"
                            >
                                <XIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                         <button
                            onClick={() => setIsSearchVisible(true)}
                            className="bg-brand-gold text-brand-dark p-2 rounded-md hover:bg-amber-300 transition-colors"
                            aria-label="Open search"
                        >
                            <SearchIcon className="w-5 h-5" />
                        </button>
                    )}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setSelectedMonth(currentMonth.key)}
                            className={getButtonClasses(currentMonth.key)}
                        >
                            {currentMonth.label}
                        </button>
                        <button
                            onClick={() => setSelectedMonth(previousMonth.key)}
                            className={getButtonClasses(previousMonth.key)}
                        >
                            {previousMonth.label}
                        </button>
                    </div>
                    <select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className="bg-gray-700 text-white rounded-md py-2 px-4 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    >
                        <option value="">All Months</option>
                        {monthOptions.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                    </select>
                </div>
                <button 
                    onClick={handleOpenAddModal}
                    className="bg-brand-gold text-brand-dark font-bold py-2 px-4 rounded-md hover:bg-amber-300 transition-colors flex items-center space-x-2 w-full sm:w-auto flex-shrink-0"
                >
                    <PlusIcon />
                    <span>New Order</span>
                </button>
            </div>
            <OrderList 
                orders={filteredOrders} 
                onView={setViewingOrder}
                onEdit={handleOpenEditModal} 
                onDelete={setDeletingOrder}
            />
            <Modal 
                title={editingOrder ? "Edit Order" : "Add New Order"} 
                isOpen={isFormModalOpen} 
                onClose={handleCloseFormModal}
            >
                <OrderForm 
                    order={editingOrder} 
                    closeModal={handleCloseFormModal} 
                />
            </Modal>
            {viewingOrder && (
                 <OrderDetailsModal 
                    order={viewingOrder}
                    isOpen={!!viewingOrder}
                    onClose={() => setViewingOrder(undefined)}
                />
            )}
            <ConfirmationModal
                isOpen={!!deletingOrder}
                onClose={() => setDeletingOrder(undefined)}
                onConfirm={handleConfirmDelete}
                title="Delete Order"
                message={`Are you sure you want to delete this order? This action cannot be undone.`}
            />
        </div>
    );
};

export default Orders;