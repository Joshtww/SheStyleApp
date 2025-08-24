import React, { useState } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import ConfirmationModal from '../shared/ConfirmationModal';

const Settings: React.FC = () => {
    const { resetData } = useAppContext();
    const [isConfirmingReset, setIsConfirmingReset] = useState(false);

    const handleReset = async () => {
        await resetData();
        setIsConfirmingReset(false);
        // Optional: show a success message
        alert("All application data has been successfully reset.");
    };

    return (
        <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-brand-gold mb-2">Data Management</h3>
                <p className="text-gray-400 mb-6">Use these settings to manage your application data.</p>
                
                <div className="p-4 bg-gray-700 rounded-md border border-red-500/50">
                    <h4 className="font-bold text-red-400">Reset Application Data</h4>
                    <p className="text-sm text-gray-300 my-2">
                        This will permanently delete all current customers and orders. This action cannot be undone.
                    </p>
                    <button 
                        onClick={() => setIsConfirmingReset(true)}
                        className="mt-2 bg-red-600 text-white font-bold py-2 px-4 rounded-md hover:bg-red-500 transition-colors w-full sm:w-auto"
                    >
                        Reset Data
                    </button>
                </div>
            </div>

            <ConfirmationModal
                isOpen={isConfirmingReset}
                onClose={() => setIsConfirmingReset(false)}
                onConfirm={handleReset}
                title="Confirm Data Reset"
                message="Are you sure you want to reset all data? This will delete all customers and orders permanently."
            />
        </div>
    );
};

export default Settings;