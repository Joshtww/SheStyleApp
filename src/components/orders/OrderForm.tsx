import React, { useState, useEffect } from 'react';
import { Order, OrderStatus, Customer, Product } from '../../types';
import { useAppContext } from '../../hooks/useAppContext';
import { PencilIcon, TrashIcon } from '../shared/Icons';

interface OrderFormProps {
    order?: Order;
    closeModal: () => void;
}

const EMPTY_PRODUCT: Omit<Product, 'id'> = {
    brand: '',
    productName: '',
    productLink: '',
    productImageUrl: '',
    size: '',
    color: '',
    customerPrice: 0,
    quantity: 1,
    status: OrderStatus.Pending,
};

const OrderForm: React.FC<OrderFormProps> = ({ order, closeModal }) => {
    const { addOrder, updateOrder, customers } = useAppContext();
    
    const getInitialState = () => ({
        customer_id: order?.customer_id || '',
        products: order?.products || [],
        notes: order?.notes || '',
        orderDate: order?.orderDate ? new Date(order.orderDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    });

    const [orderData, setOrderData] = useState(getInitialState());
    const [productData, setProductData] = useState<Omit<Product, 'id'>>(EMPTY_PRODUCT);
    const [editingProductIndex, setEditingProductIndex] = useState<number | null>(null);

    useEffect(() => {
        setOrderData(getInitialState());
    }, [order]);

    const handleOrderChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement | HTMLInputElement>) => {
        const { name, value } = e.target;
        setOrderData(prev => ({ ...prev, [name]: value }));
    };

    const handleProductChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        setProductData(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) || 0 : value }));
    };

    const handleAddOrUpdateProduct = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        // Basic validation
        if (!productData.productName || !productData.brand) {
            alert("Product Name and Brand are required.");
            return;
        }

        if (editingProductIndex !== null) {
            // Update existing product
            const updatedProducts = [...orderData.products];
            updatedProducts[editingProductIndex] = { ...updatedProducts[editingProductIndex], ...productData };
            setOrderData(prev => ({ ...prev, products: updatedProducts }));
        } else {
            // Add new product
            const newProduct: Product = { ...productData, id: `P${Date.now()}` };
            setOrderData(prev => ({ ...prev, products: [...prev.products, newProduct] }));
        }
        
        setProductData(EMPTY_PRODUCT);
        setEditingProductIndex(null);
    };
    
    const handleEditProduct = (index: number) => {
        setProductData(orderData.products[index]);
        setEditingProductIndex(index);
    };

    const handleRemoveProduct = (index: number) => {
        setOrderData(prev => ({
            ...prev,
            products: prev.products.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (orderData.customer_id === '') {
            alert('Please select a customer.');
            return;
        }
        if (orderData.products.length === 0) {
            alert('Please add at least one product to the order.');
            return;
        }
        
        const submissionData = {
            ...orderData,
            orderDate: new Date(orderData.orderDate).toISOString(),
        };

        if (order) {
            updateOrder({ ...order, ...submissionData });
        } else {
            addOrder(submissionData);
        }
        closeModal();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Order Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-300">Customer</label>
                    <select name="customer_id" value={orderData.customer_id} onChange={handleOrderChange} required className="mt-1 w-full bg-gray-700 text-white rounded p-2 border border-gray-600">
                        <option value="" disabled>Select a customer</option>
                        {customers.map((c: Customer) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-300">Order Date</label>
                    <input type="date" name="orderDate" value={orderData.orderDate} onChange={handleOrderChange} required className="mt-1 w-full bg-gray-700 text-white rounded p-2 border border-gray-600" />
                </div>
            </div>
            
            {/* Products Section */}
            <div className="space-y-4 p-4 border border-gray-600 rounded-lg">
                 <h3 className="font-bold text-brand-gold text-lg">{editingProductIndex !== null ? "Edit Product" : "Add Product"}</h3>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="Brand" name="brand" value={productData.brand} onChange={handleProductChange} className="w-full bg-gray-600 text-white rounded p-2 border border-gray-500"/>
                        <input type="text" placeholder="Product Name" name="productName" value={productData.productName} onChange={handleProductChange} className="w-full bg-gray-600 text-white rounded p-2 border border-gray-500"/>
                    </div>
                    <input type="url" placeholder="Product Link" name="productLink" value={productData.productLink} onChange={handleProductChange} className="w-full bg-gray-600 text-white rounded p-2 border border-gray-500"/>
                    <input type="url" placeholder="Product Image URL" name="productImageUrl" value={productData.productImageUrl} onChange={handleProductChange} className="w-full bg-gray-600 text-white rounded p-2 border border-gray-500"/>
                    <div className="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="Size" name="size" value={productData.size} onChange={handleProductChange} className="w-full bg-gray-600 text-white rounded p-2 border border-gray-500"/>
                        <input type="text" placeholder="Color" name="color" value={productData.color} onChange={handleProductChange} className="w-full bg-gray-600 text-white rounded p-2 border border-gray-500"/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <input type="number" placeholder="Price" step="0.01" name="customerPrice" value={productData.customerPrice} onChange={handleProductChange} className="w-full bg-gray-600 text-white rounded p-2 border border-gray-500"/>
                        <input type="number" placeholder="Qty" name="quantity" min="1" value={productData.quantity} onChange={handleProductChange} className="w-full bg-gray-600 text-white rounded p-2 border border-gray-500"/>
                    </div>
                    <button type="button" onClick={handleAddOrUpdateProduct} className="w-full bg-amber-500 text-brand-dark font-bold py-2 px-4 rounded hover:bg-amber-400">{editingProductIndex !== null ? 'Update Product' : 'Add Product to Order'}</button>
                </div>

                {orderData.products.length > 0 && (
                    <div className="space-y-2 pt-4 border-t border-gray-600">
                        <h4 className="text-md font-semibold text-gray-300">Order Items</h4>
                        {orderData.products.map((p, index) => (
                            <div key={p.id} className="flex items-center justify-between bg-gray-700 p-2 rounded">
                                <p className="text-sm text-white">{p.quantity} x {p.productName} ({p.brand})</p>
                                <div className="flex items-center space-x-2">
                                    <button type="button" onClick={() => handleEditProduct(index)} className="text-gray-400 hover:text-brand-gold"><PencilIcon className="w-4 h-4"/></button>
                                    <button type="button" onClick={() => handleRemoveProduct(index)} className="text-gray-400 hover:text-red-500"><TrashIcon className="w-4 h-4"/></button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

             <div>
                <label className="block text-sm font-medium text-gray-300">Notes</label>
                <textarea name="notes" value={orderData.notes} onChange={handleOrderChange} rows={3} className="mt-1 w-full bg-gray-700 text-white rounded p-2 border border-gray-600"></textarea>
            </div>

            <div className="flex justify-end space-x-3">
                <button type="button" onClick={closeModal} className="bg-gray-600 text-white font-bold py-2 px-4 rounded hover:bg-gray-500">Cancel</button>
                <button type="submit" className="bg-brand-gold text-brand-dark font-bold py-2 px-4 rounded hover:bg-amber-300">Save Order</button>
            </div>
        </form>
    );
};

export default OrderForm;