import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { AppContext } from './contexts/AppContext';
import { Customer, Order, OrderStatus } from './types';
import Dashboard from './components/dashboard/Dashboard';
import Orders from './components/orders/Orders';
import Customers from './components/customers/Customers';
//import Reports from './components/reports/Reports';
import Settings from './components/settings/Settings';
import BottomNav from './components/layout/BottomNav';
import Header from './components/layout/Header';
import Login from './components/auth/Login';
import { supabase } from './supabase';
import type { User } from '@supabase/supabase-js';


export type View = 'dashboard' | 'orders' | 'customers' | 'reports' | 'settings';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    setLoading(true);
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);
  
  useEffect(() => {
    if (!user) {
      setCustomers([]);
      setOrders([]);
      return;
    }

    const fetchInitialData = async () => {
      const { data: customersData } = await supabase.from('customers').select('*');
      if (customersData) setCustomers(customersData);
      
      const { data: ordersData } = await supabase.from('orders').select('*');
      if (ordersData) setOrders(ordersData as Order[]);
    };

    fetchInitialData();

    const customerSubscription = supabase.channel('public:customers')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'customers' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setCustomers(current => {
            if (current.some(c => c.id === payload.new.id)) return current;
            return [...current, payload.new as Customer];
          });
        } else if (payload.eventType === 'UPDATE') {
          setCustomers(current => current.map(c => c.id === payload.new.id ? payload.new as Customer : c));
        } else if (payload.eventType === 'DELETE') {
          setCustomers(current => current.filter(c => c.id !== (payload.old as Customer).id));
        }
      })
      .subscribe();
      
    const orderSubscription = supabase.channel('public:orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setOrders(current => {
            if (current.some(o => o.id === payload.new.id)) return current;
            return [...current, payload.new as Order];
          });
        } else if (payload.eventType === 'UPDATE') {
          setOrders(current => current.map(o => o.id === payload.new.id ? payload.new as Order : o));
        } else if (payload.eventType === 'DELETE') {
          setOrders(current => current.filter(o => o.id !== (payload.old as Order).id));
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(customerSubscription);
      supabase.removeChannel(orderSubscription);
    };
  }, [user]);


  const handleLogout = useCallback(async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  }, []);

  const addCustomer = useCallback(async (customer: Omit<Customer, 'id' | 'created_at' | 'updated_at'>) => {
    const newCustomerData = {
      ...customer
    };
    const { data: newCustomer, error } = await supabase
      .from('customers')
      .insert([newCustomerData])
      .select()
      .single();

    if (error) {
      console.error("Error adding customer:", error);
      alert(`Failed to add customer: ${error.message}`);
    } else if (newCustomer) {
      setCustomers(current => [...current, newCustomer]);
    }
  }, []);
  
  const addOrder = useCallback(async (order: Omit<Order, 'id' | 'created_at' | 'updated_at'>) => {
    const newOrderData = {
      ...order
    };
     const { data: newOrder, error } = await supabase
      .from('orders')
      .insert([newOrderData])
      .select()
      .single();

    if (error) {
      console.error("Error adding order:", error);
      alert(`Failed to add order: ${error.message}`);
    } else if (newOrder) {
      setOrders(current => [...current, newOrder as Order]);
    }
  }, []);
  
  const updateOrder = useCallback(async (updatedOrder: Order) => {
    const { id, created_at, ...dataToUpdate } = updatedOrder;
    const { data: returnedOrder, error } = await supabase
      .from('orders')
      .update(dataToUpdate)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error("Error updating order:", error);
      alert(`Failed to update order: ${error.message}`);
    } else if (returnedOrder) {
      setOrders(current => current.map(o => o.id === id ? returnedOrder as Order : o));
    }
  }, []);
  
  const updateCustomer = useCallback(async (updatedCustomer: Customer) => {
    const { id, created_at, ...dataToUpdate } = updatedCustomer;
    const { data: returnedCustomer, error } = await supabase
      .from('customers')
      .update(dataToUpdate)
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error("Error updating customer:", error);
      alert(`Failed to update customer: ${error.message}`);
    } else if (returnedCustomer) {
      setCustomers(current => current.map(c => c.id === id ? returnedCustomer : c));
    }
  }, []);

  const deleteCustomer = useCallback(async (customerId: string) => {
    const { error: orderError } = await supabase.from('orders').delete().eq('customer_id', customerId);
    if (orderError) {
      console.error("Error deleting customer's orders:", orderError);
      alert(`Failed to delete orders for customer: ${orderError.message}`);
      return;
    }
    
    const { error: customerError } = await supabase.from('customers').delete().eq('id', customerId);
    if (customerError) {
      console.error("Error deleting customer:", customerError);
      alert(`Failed to delete customer: ${customerError.message}`);
    } else {
      setOrders(current => current.filter(o => o.customer_id !== customerId));
      setCustomers(current => current.filter(c => c.id !== customerId));
    }
  }, []);

  const deleteOrder = useCallback(async (orderId: string) => {
    const { error } = await supabase.from('orders').delete().eq('id', orderId);
    if (error) {
      console.error("Error deleting order:", error);
      alert(`Failed to delete order: ${error.message}`);
    } else {
      setOrders(current => current.filter(o => o.id !== orderId));
    }
  }, []);
  
  const resetData = useCallback(async () => {
    await supabase.from('orders').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    await supabase.from('customers').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  }, []);

  const getCustomerById = useCallback((id: string) => customers.find(c => c.id === id), [customers]);

  const getOrderTotals = useCallback((order: Order) => {
    const totalCustomerPrice = order.products.reduce((sum, p) => sum + (p.customerPrice * p.quantity), 0);
    return { totalCustomerPrice };
  }, []);

  const overdueProcessingOrdersCount = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    return orders.filter(order => {
        const orderDate = new Date(order.orderDate);
        const orderYear = orderDate.getFullYear();
        const orderMonth = orderDate.getMonth();
        const isFromPreviousMonth = orderYear < currentYear || (orderYear === currentYear && orderMonth < currentMonth);

        if (!isFromPreviousMonth) return false;
        return order.products.some(p => p.status === OrderStatus.Processing);
    }).length;
  }, [orders]);

  const contextValue = useMemo(() => ({
    customers,
    orders,
    addCustomer,
    addOrder,
    updateOrder,
    updateCustomer,
    deleteCustomer,
    deleteOrder,
    getCustomerById,
    getOrderTotals,
    resetData,
  }), [customers, orders, getOrderTotals, getCustomerById, addCustomer, addOrder, updateCustomer, updateOrder, deleteCustomer, deleteOrder, resetData]);


  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'orders':
        return <Orders />;
      case 'customers':
        return <Customers />;
     // case 'reports':
     //   return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  const titles: Record<View, string> = {
    dashboard: "Dashboard",
    orders: "Manage Orders",
    customers: "Manage Customers",
    reports: "Generate Reports",
    settings: "Settings",
  }
  
  if (loading) {
    return <div className="min-h-screen bg-brand-dark flex items-center justify-center text-brand-gold">Loading...</div>;
  }
  
  if (!user) {
    return <Login />;
  }

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen bg-brand-dark text-brand-light font-sans">
        <div className="pb-16 md:pb-0">
          <Header title={titles[activeView]} onLogout={handleLogout} />
          <main className="p-4 sm:p-6">
            {renderView()}
          </main>
        </div>
        <BottomNav activeView={activeView} setActiveView={setActiveView} overdueOrdersCount={overdueProcessingOrdersCount} />
      </div>
    </AppContext.Provider>
  );
};

export default App;