import React from 'react';
import { LogoutIcon } from '../shared/Icons';

interface HeaderProps {
    title: string;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onLogout }) => {
    return (
        <header className="bg-brand-dark sticky top-0 z-10 p-4 border-b border-gray-700 flex justify-between items-center">
            <div className="w-10"></div> {/* Spacer */}
            <h1 className="text-xl font-bold text-brand-gold text-center">{title}</h1>
            <button 
                onClick={onLogout} 
                className="text-gray-400 hover:text-brand-gold transition-colors flex items-center space-x-2"
                aria-label="Logout"
            >
                <LogoutIcon className="w-6 h-6" />
            </button>
        </header>
    );
};

export default Header;