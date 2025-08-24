import React, { useMemo } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Order, OrderStatus } from '../../types';

interface SalesChartProps {
    orders: Order[];
}

const SalesChart: React.FC<SalesChartProps> = ({ orders }) => {
    
    const chartData = useMemo(() => {
        const salesByMonth: { [key: string]: number } = {};
        
        orders.forEach(order => {
            const deliveredValue = order.products
                .filter(p => p.status === OrderStatus.Delivered)
                .reduce((sum, p) => sum + (p.customerPrice * p.quantity), 0);

            if (deliveredValue > 0) {
                const date = new Date(order.updated_at);
                const month = date.toLocaleString('default', { month: 'short', year: '2-digit' });
                if (!salesByMonth[month]) {
                    salesByMonth[month] = 0;
                }
                salesByMonth[month] += deliveredValue;
            }
        });
            
        const sortedMonths = Object.keys(salesByMonth).sort((a, b) => {
            const [m1, y1] = a.split(' ');
            const [m2, y2] = b.split(' ');
            const date1 = new Date(`1 ${m1} 20${y1}`);
            const date2 = new Date(`1 ${m2} 20${y2}`);
            return date1.getTime() - date2.getTime();
        });

        return sortedMonths.map(month => ({
            name: month,
            sales: salesByMonth[month]
        }));

    }, [orders]);

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #4B5563' }} formatter={(value: number) => `$${value.toFixed(2)}`} />
                    <Legend />
                    <Line type="monotone" dataKey="sales" stroke="#FBBF24" strokeWidth={2} activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SalesChart;