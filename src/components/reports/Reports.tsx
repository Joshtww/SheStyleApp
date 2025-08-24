import React from 'react';
import { useAppContext } from '../../hooks/useAppContext';

// CSV Exporter utility function
const exportToCsv = (filename: string, rows: Record<string, any>[]) => {
    if (!rows || rows.length === 0) {
        alert("No data to export.");
        return;
    }

    const separator = ',';
    const keys = Object.keys(rows[0]);
    const csvContent =
        keys.join(separator) +
        '\n' +
        rows.map(row => {
            return keys.map(k => {
                let cell = row[k] === null || row[k] === undefined ? '' : row[k];
                cell = cell instanceof Date
                    ? cell.toLocaleString()
                    : cell.toString().replace(/"/g, '""');
                if (cell.search(/("|,|\n)/g) >= 0) {
                    cell = `"${cell}"`;
                }
                return cell;
            }).join(separator);
        }).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};


const Reports: React.FC = () => {
    const { orders, customers, getCustomerById } = useAppContext();

    const handleExportOrders = () => {
        const formattedRows = orders.flatMap(o => {
            const customerName = getCustomerById(o.customer_id)?.name || 'N/A';
            return o.products.map(p => ({
                orderId: o.id,
                customerName: customerName,
                orderDate: new Date(o.orderDate).toLocaleDateString(),
                productId: p.id,
                productStatus: p.status,
                brand: p.brand,
                productName: p.productName,
                size: p.size,
                color: p.color,
                quantity: p.quantity,
                customerPrice: p.customerPrice,
                totalPrice: p.customerPrice * p.quantity,
            }));
        });
        exportToCsv('orders_report_detailed.csv', formattedRows);
    };

    const handleExportCustomers = () => {
        const formattedCustomers = customers.map(c => ({
            customerId: c.id,
            name: c.name,
            email: c.email,
            phone: c.phone,
            joinDate: new Date(c.created_at).toLocaleDateString(),
        }));
        exportToCsv('customers_report.csv', formattedCustomers);
    };

    return (
        <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-brand-gold mb-4">Export Data</h3>
                <p className="text-gray-400 mb-6">Download your business data in CSV format for analysis or record-keeping.</p>
                
                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-gray-700 rounded-md">
                        <div>
                            <h4 className="font-bold text-white">Detailed Orders Report</h4>
                            <p className="text-sm text-gray-300">Export a list of all products in every order.</p>
                        </div>
                        <button 
                            onClick={handleExportOrders}
                            className="mt-3 sm:mt-0 bg-brand-gold text-brand-dark font-bold py-2 px-4 rounded-md hover:bg-amber-300 transition-colors w-full sm:w-auto"
                        >
                            Export Orders
                        </button>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-gray-700 rounded-md">
                        <div>
                            <h4 className="font-bold text-white">Customers Report</h4>
                            <p className="text-sm text-gray-300">Export a complete list of your customers.</p>
                        </div>
                        <button 
                            onClick={handleExportCustomers}
                            className="mt-3 sm:mt-0 bg-brand-gold text-brand-dark font-bold py-2 px-4 rounded-md hover:bg-amber-300 transition-colors w-full sm:w-auto"
                        >
                            Export Customers
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;