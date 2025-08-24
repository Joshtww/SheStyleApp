import React, { useMemo } from 'react';
import { Order, OrderStatus } from '../../types';
import { useAppContext } from '../../hooks/useAppContext';
import { PencilIcon, TrashIcon } from '../shared/Icons';
import OrderImageCollage from './OrderImageCollage';

interface OrderItemProps {
  order: Order;
  onView: (order: Order) => void;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
}

const getStatusColor = (status: OrderStatus | 'Mixed') => {
    switch (status) {
        case OrderStatus.Pending: return 'bg-blue-500';
        case OrderStatus.Processing: return 'bg-yellow-500';
        case OrderStatus.AtKaranfilTR: return 'bg-indigo-500';
        case OrderStatus.AtAramex: return 'bg-orange-500';
        case OrderStatus.InStock: return 'bg-teal-500';
        case OrderStatus.Delivered: return 'bg-green-500';
        case OrderStatus.Cancelled: return 'bg-red-500';
        case 'Mixed': return 'bg-gray-500';
        default: return 'bg-gray-500';
    }
};

const formatDate = (dateString: string | undefined | null) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    });
};

const OrderItem: React.FC<OrderItemProps> = ({ order, onView, onEdit, onDelete }) => {
    const { getCustomerById, getOrderTotals } = useAppContext();
    const customer = getCustomerById(order.customer_id);

    const firstProduct = order.products[0];
    const { totalCustomerPrice } = getOrderTotals(order);
    const uniqueBrands = [...new Set(order.products.map(p => p.brand))].join(', ');

    const statusSummary = useMemo(() => {
        const statuses = order.products.map(p => p.status);
        const uniqueStatuses = [...new Set(statuses)];

        if (uniqueStatuses.length === 1) {
            return { text: uniqueStatuses[0], color: getStatusColor(uniqueStatuses[0]) };
        }

        const statusCounts = statuses.reduce((acc, status) => {
            acc[status] = (acc[status] || 0) + 1;
            return acc;
        }, {} as Record<OrderStatus, number>);
        
        const summaryText = Object.entries(statusCounts)
            .map(([status, count]) => `${count} ${status.replace(' 🇹🇷', '')}`)
            .join(', ');

        return { text: 'Mixed', color: getStatusColor('Mixed'), summary: summaryText };

    }, [order.products]);

    const showKaranfilDate = useMemo(() => {
        return order.karanfilDate && order.products.some(p => [
            OrderStatus.AtKaranfilTR,
            OrderStatus.AtAramex,
            OrderStatus.InStock,
            OrderStatus.Delivered
        ].includes(p.status));
    }, [order]);

    return (
        <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden flex transition-transform transform hover:scale-[1.02] cursor-pointer" onClick={() => onView(order)}>
            <div className="w-24 flex-shrink-0 bg-gray-900">
                <OrderImageCollage products={order.products} />
            </div>
            <div className="p-3 flex-grow flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start">
                        <h3 className="font-bold text-brand-gold text-lg">
                            {firstProduct?.productName}
                            {order.products.length > 1 && <span className="text-sm font-normal text-gray-400 ml-2">(+{order.products.length - 1} more)</span>}
                        </h3>
                         <span className={`text-xs font-semibold px-2 py-1 rounded-full text-white ${statusSummary.color}`}>
                            {statusSummary.text}
                        </span>
                    </div>
                     {statusSummary.summary && <p className="text-xs text-gray-400 mt-1">{statusSummary.summary}</p>}
                     {showKaranfilDate && <p className="text-xs text-gray-500 mt-1">🇹🇷 Arrived: {formatDate(order.karanfilDate)}</p>}
                    <p className="text-sm text-gray-300">{uniqueBrands}</p>
                    <p className="text-xs text-gray-400">For: {customer?.name || 'Unknown'}</p>
                    <p className="text-xs text-gray-500">Ordered: {formatDate(order.orderDate)}</p>
                </div>
                 <div className="flex items-center justify-between mt-2 gap-2">
                    <p className="text-lg font-semibold text-white">${totalCustomerPrice.toFixed(2)}</p>
                    <div className="flex items-center gap-2">
                         <button onClick={(e) => { e.stopPropagation(); onEdit(order); }} className="text-gray-400 hover:text-brand-gold p-1">
                            <PencilIcon className="w-4 h-4" />
                        </button>
                         <button onClick={(e) => { e.stopPropagation(); onDelete(order); }} className="text-gray-400 hover:text-red-500 p-1">
                            <TrashIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderItem;