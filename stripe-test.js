// Test if Stripe works with current header
console.log('🧪 Testing Stripe compatibility...');

// Check if Stripe is loaded
if (typeof window.Stripe === 'undefined') {
    console.log('❌ Stripe not loaded');
} else {
    console.log('✅ Stripe is loaded');
}

// Test click event propagation
document.addEventListener('click', (e) => {
    const stripeButton = e.target.closest('[data-stripe*="checkout"]');
    if (stripeButton) {
        console.log('✅ Stripe button click detected - event propagation working');
    }
}, true);
