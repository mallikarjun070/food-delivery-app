import React from 'react';
import { Link } from 'react-router-dom';
import { Store } from 'lucide-react';

const RestaurantDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border border-slate-100">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Restaurant Dashboard</h1>
        <p className="text-slate-600 mb-8">Manage your menu, view active orders, and track your earnings.</p>
        <Link to="/" className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-medium transition-colors w-full">
          <Store size={20} />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default RestaurantDashboard;
