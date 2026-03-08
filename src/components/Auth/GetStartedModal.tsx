// src/components/Auth/GetStartedModal.tsx - Update plans to match landing page
const PRICING_PLANS = [
  {
    id: 'free',
    name: 'Free Plan',
    price: '$0',
    description: 'Try sample brain games and activities together.',
    features: [
      'Sample Brain Games',
      'Basic Activities', 
      'Limited Access'
    ],
    buttonText: 'Start Free',
    popular: false,
    priceId: null
  },
  {
    id: 'parent',
    name: 'Parent Plan',
    price: '$7.99',
    description: 'Perfect for families with multiple children',
    features: [
      '50+ Cognitive Games',
      'Printable Worksheets',
      'Progress Analytics', 
      'Multiple Children'
    ],
    buttonText: 'Subscribe Now',
    popular: true,
    priceId: import.meta.env.VITE_STRIPE_PARENT_PRICE_ID // Should be $7.99 price
  },
  {
    id: 'teacher',
    name: 'Teacher Plan', 
    price: '$14.99',
    description: 'Ideal for classrooms and educators',
    features: [
      'Everything in Parent Plan',
      'Classroom Tools',
      'Student Tracking',
      'Lesson Planning'
    ],
    buttonText: 'Get Started',
    popular: false,
    priceId: import.meta.env.VITE_STRIPE_TEACHER_PRICE_ID // Should be $14.99 price
  }
];