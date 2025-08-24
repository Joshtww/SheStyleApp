import React, { useState } from 'react';
import { supabase } from '../../supabase';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (error) {
        setError(error.message);
      }
      // App.tsx's onAuthStateChange will handle the rest.
    } catch (error: any) {
        setError('An unexpected error occurred. Please try again later.');
        console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-brand-gold text-center mb-8">
          SheStyle Management
        </h1>
        <div className="bg-gray-800 rounded-lg shadow-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                className="mt-1 w-full bg-gray-700 text-white rounded p-3 border border-gray-600 focus:ring-brand-gold focus:border-brand-gold"
                placeholder="user1@shop.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Password</label>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                className="mt-1 w-full bg-gray-700 text-white rounded p-3 border border-gray-600 focus:ring-brand-gold focus:border-brand-gold"
                placeholder="password123"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-brand-gold text-brand-dark font-bold py-3 px-4 rounded-md hover:bg-amber-300 transition-colors disabled:bg-gray-500"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </div>
          </form>
        </div>
         <p className="text-center text-gray-500 text-xs mt-4">
            For authorized users only.
          </p>
      </div>
    </div>
  );
};

export default Login;