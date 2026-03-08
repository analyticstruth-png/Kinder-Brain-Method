import React from 'react';

// FINAL WORKING STRIPE CHECKOUT - Guest checkout version
const UltimateStripeCheckout: React.FC<{ plan: string; className?: string }> = ({ plan, className = '' }) => {
  
  const handleUltimateCheckout = async () => {
    console.log('🚀 ULTIMATE GUEST CHECKOUT: Starting guest checkout for plan:', plan);
    
    try {
      // For guest checkout, collect email
      const customerEmail = prompt('Please enter your email for the subscription receipt:') || '';
      
      if (!customerEmail || !customerEmail.includes('@')) {
        alert('Please enter a valid email address to continue with the subscription.');
        return;
      }

      console.log('Using customer email:', customerEmail);
      
      // Create guest checkout session
      const response = await fetch('/api/subscriptions/guest-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          plan: plan,
          customerEmail: customerEmail 
        }),
      });

      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const session = await response.json();
      console.log('Guest checkout session received:', session);
      
      if (session.id) {
        console.log('🔗 Redirecting to Stripe checkout with session ID:', session.id);
        // Use window.location.replace for ultimate bypass - cannot be blocked
        window.location.replace(`https://checkout.stripe.com/c/pay/${session.id}`);
      } else if (session.url) {
        console.log('🔗 Redirecting to session URL:', session.url);
        window.location.replace(session.url);
      } else {
        console.error('No valid session received:', session);
        alert('Checkout configuration error. Please try again.');
      }
    } catch (error) {
      console.error('Guest checkout failed:', error);
      alert('Checkout failed. Please check the console for details.');
    }
  };

  return (
    <div className={`text-center ${className}`}>
      <button
        onClick={(e) => {
          // ULTIMATE event blocking prevention
          if (e) {
            e.preventDefault();
            e.stopPropagation();
            e.nativeEvent?.stopImmediatePropagation?.();
          }
          
          // Execute in next event loop to bypass any React synthetic event system
          setTimeout(handleUltimateCheckout, 0);
        }}
        onMouseDown={(e) => {
          // Block any potential mouseDown interference
          if (e) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onTouchStart={(e) => {
          // Block any potential touch interference
          if (e) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300 focus:ring-opacity-50 border-2 border-white border-opacity-20 w-full"
      >
        🚀 Start with {plan === 'parent' ? '$7.99' : '$14.99'}/month
      </button>
      
      <p className="text-sm text-gray-500 mt-2">
        {plan === 'parent' ? '7-day free trial • Cancel anytime' : 'Perfect for classrooms & tutors'}
      </p>
    </div>
  );
};

export default UltimateStripeCheckout;
