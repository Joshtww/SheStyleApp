import React from 'react';
import { XIcon } from './Icons';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-lg shadow-xl w-full max-w-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-lg font-bold text-brand-gold">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <XIcon className="w-5 h-5"/>
          </button>
        </div>
        <div className="p-4">
            <p className="text-gray-300">{message}</p>
        </div>
        <div className="flex justify-end space-x-3 p-4 bg-gray-900 rounded-b-lg">
            <button 
                onClick={onClose} 
                className="bg-gray-600 text-white font-bold py-2 px-4 rounded hover:bg-gray-500 transition-colors"
            >
                Cancel
            </button>
            <button 
                onClick={onConfirm} 
                className="bg-red-600 text-white font-bold py-2 px-4 rounded hover:bg-red-500 transition-colors"
            >
                Confirm Delete
            </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;