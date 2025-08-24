import React from 'react';
import { View } from '../../App';
import { HomeIcon, ShoppingBagIcon, UsersIcon, CogIcon } from '../shared/Icons';

interface BottomNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
  overdueOrdersCount: number;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
  notificationCount?: number;
}> = ({ label, icon, isActive, onClick, notificationCount }) => {
  const activeClasses = 'text-brand-gold';
  const inactiveClasses = 'text-gray-400 hover:text-brand-gold';

  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center w-full transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
      {notificationCount && notificationCount > 0 && (
        <span className="absolute top-0 right-1/4 transform translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-gray-900">
          {notificationCount}
        </span>
      )}
    </button>
  );
};


const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView, overdueOrdersCount }) => {
  const navItems: { view: View; label: string; icon: React.ReactNode; notificationCount?: number }[] = [
    { view: 'dashboard', label: 'Dashboard', icon: <HomeIcon /> },
    { view: 'orders', label: 'Orders', icon: <ShoppingBagIcon />, notificationCount: overdueOrdersCount },
    { view: 'customers', label: 'Customers', icon: <UsersIcon /> },
   // { view: 'reports', label: 'Reports', icon: <DocumentTextIcon /> },
    { view: 'settings', label: 'Settings', icon: <CogIcon /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 h-16 flex md:hidden z-20">
      {navItems.map((item) => (
        <NavItem
          key={item.view}
          label={item.label}
          icon={item.icon}
          isActive={activeView === item.view}
          onClick={() => setActiveView(item.view)}
          notificationCount={item.notificationCount}
        />
      ))}
    </nav>
  );
};

export default BottomNav;