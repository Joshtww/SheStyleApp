import React, { useState, useMemo } from 'react';
import { Order, OrderStatus } from '../../types';
import Modal from '../shared/Modal';
import { useAppContext } from '../../hooks/useAppContext';

interface OrderDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.Pending: return 'border-blue-500';
        case OrderStatus.Processing: return 'border-yellow-500';
        case OrderStatus.AtKaranfilTR: return 'border-indigo-500';
        case OrderStatus.AtAramex: return 'border-orange-500';
        case OrderStatus.InStock: return 'border-teal-500';
        case OrderStatus.Delivered: return 'border-green-500';
        case OrderStatus.Cancelled: return 'border-red-500';
        default: return 'border-gray-500';
    }
};


const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({ isOpen, onClose, order }) => {
    const { getCustomerById, updateOrder } = useAppContext();
    const customer = getCustomerById(order.customer_id);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const handleProductStatusChange = (productId: string, newStatus: OrderStatus) => {
        const updatedProducts = order.products.map(p => 
            p.id === productId ? { ...p, status: newStatus } : p
        );

        let updatedOrder = { ...order, products: updatedProducts };

        // If status is changed to 'At Karanfil TR' and date is not set, set it to today
        if (newStatus === OrderStatus.AtKaranfilTR && !updatedOrder.karanfilDate) {
            updatedOrder.karanfilDate = new Date().toISOString();
        }

        updateOrder(updatedOrder);
    };

    const handleKaranfilDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newDate = e.target.value;
        const updatedDate = newDate ? new Date(newDate).toISOString() : null;
        updateOrder({ ...order, karanfilDate: updatedDate });
    };

    const showKaranfilDateInput = useMemo(() => {
        return order.karanfilDate || order.products.some(p => [
            OrderStatus.AtKaranfilTR,
            OrderStatus.AtAramex,
            OrderStatus.InStock,
            OrderStatus.Delivered
        ].includes(p.status));
    }, [order]);

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose} title={`Order Details`}>
                <div className="space-y-4">
                    <div>
                        <h3 className="font-bold text-brand-gold">Customer</h3>
                        <p className="text-gray-300">{customer?.name}</p>
                        <p className="text-sm text-gray-400">{customer?.email}</p>
                    </div>

                    {showKaranfilDateInput && (
                        <div>
                            <h3 className="font-bold text-brand-gold">Karanfil TR Arrival Date</h3>
                            <input
                                type="date"
                                value={order.karanfilDate ? new Date(order.karanfilDate).toISOString().split('T')[0] : ''}
                                onChange={handleKaranfilDateChange}
                                className="mt-1 w-full bg-gray-700 text-white rounded p-2 border border-gray-600"
                            />
                        </div>
                    )}

                    {order.notes && (
                        <div>
                            <h3 className="font-bold text-brand-gold">Notes</h3>
                            <p className="text-gray-300 italic">{order.notes}</p>
                        </div>
                    )}
                    <div>
                        <h3 className="font-bold text-brand-gold mb-2">Products</h3>
                        <div className="space-y-3">
                            {order.products.map(product => (
                                <div key={product.id} className={`bg-gray-700 p-3 rounded-lg border-l-4 ${getStatusColor(product.status)} flex items-start space-x-3`}>
                                    <img
                                        src={product.productImageUrl?.trim() || 'https://via.placeholder.com/80'}
                                        alt={product.productName}
                                        className="w-20 h-20 object-cover rounded-md flex-shrink-0 cursor-pointer transition-transform transform hover:scale-105"
                                        onClick={() => product.productImageUrl && setSelectedImage(product.productImageUrl.trim())}
                                    />
                                    <div className="flex-grow">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="font-semibold text-white">{product.productName}</p>
                                                <p className="text-sm text-gray-400">{product.brand}</p>
                                                <p className="text-xs text-gray-400">
                                                    {product.size} / {product.color} - Qty: {product.quantity}
                                                </p>
                                            </div>
                                            <div className="text-right flex-shrink-0 ml-2">
                                                <p className="font-semibold text-white">${(product.customerPrice * product.quantity).toFixed(2)}</p>
                                            </div>
                                        </div>
                                        <div className="mt-2">
                                            <select
                                                value={product.status}
                                                onChange={(e) => handleProductStatusChange(product.id, e.target.value as OrderStatus)}
                                                className="w-full bg-gray-600 text-white text-sm rounded p-1 border border-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-gold"
                                            >
                                                {Object.values(OrderStatus).map(status => (
                                                    <option key={status} value={status}>{status}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-right mt-4 pt-4 border-t border-gray-700">
                        <button onClick={onClose} className="bg-gray-600 text-white font-bold py-2 px-4 rounded hover:bg-gray-500">
                            Close
                        </button>
                    </div>
                </div>
            </Modal>
            
            {selectedImage && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-[100]"
                    onClick={() => setSelectedImage(null)}
                >
                    <img 
                        src={selectedImage} 
                        alt="Enlarged product" 
                        className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg"
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image itself
                    />
                </div>
            )}
        </>
    );
};

export default OrderDetailsModal;