import React, { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { Order } from '../../types';

interface BrandDistributionChartProps {
    orders: Order[];
}

const COLORS = ['#FBBF24', '#F87171', '#60A5FA', '#34D399', '#A78BFA', '#F472B6'];

const BrandDistributionChart: React.FC<BrandDistributionChartProps> = ({ orders }) => {
    const chartData = useMemo(() => {
        const brandCounts: { [key: string]: number } = {};
        orders.flatMap(order => order.products).forEach(product => {
            brandCounts[product.brand] = (brandCounts[product.brand] || 0) + product.quantity;
        });
        return Object.entries(brandCounts).map(([name, value]) => ({ name, value }));
    }, [orders]);

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                        {chartData.map((_entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #4B5563' }} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default BrandDistributionChart;