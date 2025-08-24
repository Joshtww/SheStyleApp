import React from 'react';
import { CrownIcon } from '../shared/Icons';

export interface Spender {
    name: string;
    total: number;
}

interface TopSpendersListProps {
    spenders: Spender[];
}

const TopSpendersList: React.FC<TopSpendersListProps> = ({ spenders }) => {
    return (
        <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 p-4">
            <h3 className="text-lg font-semibold text-brand-gold mb-4">Top Spenders</h3>
            {spenders.length > 0 ? (
                <ul className="space-y-3">
                    {spenders.map((spender, index) => (
                        <li key={index} className="flex items-center justify-between bg-white/5 backdrop-blur-sm p-3 rounded-lg">
                            <div className="flex items-center space-x-3">
                                {index === 0 && <CrownIcon className="w-5 h-5 text-brand-gold" />}
                                <span className={`font-medium ${index === 0 ? 'text-white' : 'text-gray-300'}`}>{spender.name}</span>
                            </div>
                            <span className="font-bold text-brand-gold">${spender.total.toLocaleString()}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-400 text-center py-4">No spending data available yet.</p>
            )}
        </div>
    );
};

export default TopSpendersList;