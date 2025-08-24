import React, { useMemo } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import StatCard from './StatCard';
import SalesChart from './SalesChart';
import BrandDistributionChart from './BrandDistributionChart';
import TopSpendersList, { Spender } from './TopSpendersList';
import { OrderStatus } from '../../types';

const Dashboard: React.FC = () => {
    const { orders, customers, getCustomerById } = useAppContext();

    const stats = useMemo(() => {
        const deliveredProducts = orders.flatMap(o => 
            o.products.filter(p => p.status === OrderStatus.Delivered).map(p => ({ ...p, customer_id: o.customer_id }))
        );
        
        const deliveredOrders = orders.filter(o => o.products.some(p => p.status === OrderStatus.Delivered));

        const totalSales = deliveredProducts.reduce((sum, p) => sum + (p.customerPrice * p.quantity), 0);
        
        const avgOrderValue = deliveredOrders.length > 0 ? totalSales / deliveredOrders.length : 0;
        
        const pendingOrdersCount = orders.filter(o => 
            o.products.some(p => p.status === OrderStatus.Pending)
        ).length;

        const inStockItemsCount = orders
            .flatMap(o => o.products)
            .filter(p => p.status === OrderStatus.InStock)
            .reduce((sum, p) => sum + p.quantity, 0);

        const customerSpending: { [key: string]: number } = {};
        orders.forEach(order => {
            const deliveredValue = order.products
                .filter(p => p.status === OrderStatus.Delivered)
                .reduce((sum, p) => sum + (p.customerPrice * p.quantity), 0);
            if (deliveredValue > 0) {
                customerSpending[order.customer_id] = (customerSpending[order.customer_id] || 0) + deliveredValue;
            }
        });

        const topSpenders: Spender[] = Object.entries(customerSpending)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 3)
            .map(([customerId, total]) => {
                const customer = getCustomerById(customerId);
                return {
                    name: customer ? customer.name : 'Unknown',
                    total: total,
                };
            });

        return {
            totalSales,
            totalOrders: orders.length,
            totalCustomers: customers.length,
            avgOrderValue,
            pendingOrdersCount,
            inStockItemsCount,
            topSpenders
        };
    }, [orders, customers, getCustomerById]);


    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <StatCard title="Total Sales" value={`$${stats.totalSales.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} />
                <StatCard title="Total Orders" value={stats.totalOrders.toString()} />
                <StatCard title="Total Customers" value={stats.totalCustomers.toString()} />
                <StatCard title="Avg. Order Value" value={`$${stats.avgOrderValue.toFixed(2)}`} />
                <StatCard title="Pending Orders" value={stats.pendingOrdersCount.toString()} />
                <StatCard title="Items In Stock" value={stats.inStockItemsCount.toString()} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 p-4">
                    <h3 className="text-lg font-semibold text-brand-gold mb-4">Sales Over Time</h3>
                    <SalesChart orders={orders} />
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 p-4">
                    <h3 className="text-lg font-semibold text-brand-gold mb-4">Products by Brand</h3>
                    <BrandDistributionChart orders={orders} />
                </div>
            </div>

            <div>
                <TopSpendersList spenders={stats.topSpenders} />
            </div>
        </div>
    );
};

export default Dashboard;