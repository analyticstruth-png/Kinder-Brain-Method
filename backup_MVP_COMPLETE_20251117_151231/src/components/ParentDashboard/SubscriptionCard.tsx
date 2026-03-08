// src/components/ParentDashboard/SubscriptionCard.tsx
import React from 'react';
import { Subscription } from '../../types/parentTypes';

interface SubscriptionCardProps {
  subscription: Subscription | null;
}

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({ subscription }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatPrice = (price: number, interval: string) => {
    return `$${price.toFixed(2)}/${interval}`;
  };

  const getStatusColor = (status: string): string => {
    const statusColors: { [key: string]: string } = {
      'active': 'bg-green-100 text-green-800',
      'canceled': 'bg-red-100 text-red-800',
      'past_due': 'bg-yellow-100 text-yellow-800',
      'incomplete': 'bg-gray-100 text-gray-800'
    };
    return statusColors[status] || 'bg-gray-100 text-gray-800';
  };

  if (!subscription) {
    return (
      <div className="card bg-white rounded-lg shadow-md p-6">
        <div className="card-header flex justify-between items-center mb-4">
          <h3 className="card-title text-xl font-semibold">Subscription Plan</h3>
          <div className="card-icon text-2xl">👑</div>
        </div>
        <div className="text-center py-8">
          <div className="text-4xl mb-2">🔒</div>
          <p className="text-gray-600 mb-4">No active subscription</p>
          <button className="btn btn-primary bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors w-full">
            View Plans
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card bg-white rounded-lg shadow-md p-6">
      <div className="card-header flex justify-between items-center mb-4">
        <h3 className="card-title text-xl font-semibold">Subscription Plan</h3>
        <div className="card-icon text-2xl">👑</div>
      </div>
      
      <div className="subscription-details space-y-3 mb-6">
        <div className="detail-item flex justify-between items-center">
          <span className="text-gray-600">Status:</span>
          <span className={`subscription-status px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(subscription.status)}`}>
            {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
          </span>
        </div>
        
        <div className="detail-item flex justify-between items-center">
          <span className="text-gray-600">Plan:</span>
          <span className="font-semibold capitalize">{subscription.plan}</span>
        </div>
        
        <div className="detail-item flex justify-between items-center">
          <span className="text-gray-600">Renewal Date:</span>
          <span className="font-medium">{formatDate(subscription.currentPeriodEnd)}</span>
        </div>
        
        <div className="detail-item flex justify-between items-center">
          <span className="text-gray-600">Price:</span>
          <span className="font-semibold">
            {formatPrice(subscription.price, subscription.interval)}
          </span>
        </div>
      </div>
      
      <button className="btn btn-primary bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors w-full">
        Manage Subscription
      </button>

      {/* Plan Features */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h4 className="font-semibold mb-3">Plan Features:</h4>
        <ul className="space-y-2 text-sm">
          {subscription.plan === 'free' && (
            <>
              <li className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span>4 Free Cognitive Games</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span>Basic Progress Tracking</span>
              </li>
            </>
          )}
          {(subscription.plan === 'parent' || subscription.plan === 'premium') && (
            <>
              <li className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span>All Cognitive Games</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span>Advanced Analytics</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span>Printable Resources</span>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default SubscriptionCard;