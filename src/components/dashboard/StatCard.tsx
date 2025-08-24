import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value }) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 p-4 text-center">
      <h4 className="text-sm text-gray-400 font-medium uppercase">{title}</h4>
      <p className="text-2xl font-bold text-brand-gold mt-1">{value}</p>
    </div>
  );
};

export default StatCard;