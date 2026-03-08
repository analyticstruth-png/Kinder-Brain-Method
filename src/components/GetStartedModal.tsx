import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./GetStartedModal.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlan?: string;
}

const GetStartedModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  initialPlan = "free"
}) => {
  const [currentView, setCurrentView] = useState<"signup" | "signin">("signup");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: initialPlan
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { loginWithGoogle } = useAuth();

  console.log("🎯 MODAL COMPONENT RENDERED - Props:", { isOpen, initialPlan });

  const handlePaymentRedirect = async (plan: "parent" | "teacher") => {
    console.log("💰 Processing payment for plan:", plan);
    setIsLoading(true);
    setError("");
    
    try {
      // Use the guest checkout endpoint (no authentication required)
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const checkoutUrl = `${apiUrl}/api/subscriptions/guest-checkout`;
      
      console.log("🔗 Calling guest checkout endpoint:", checkoutUrl);
      
      // Make POST request to guest checkout with email
      const response = await fetch(checkoutUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plan: plan,
          customerEmail: formData.email || 'guest@example.com'
        })
      });
      
      console.log("📡 Response status:", response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Server error:", errorText);
        throw new Error(`Payment failed: ${response.status} ${errorText}`);
      }
      
      const data = await response.json();
      console.log("📦 Response data:", data);
      
      if (data.url) {
        // Redirect to Stripe Checkout
        console.log("🔗 Redirecting to Stripe checkout:", data.url);
        window.location.href = data.url;
      } else if (data.mock && data.url) {
        // Handle mock mode (development)
        console.log("🎭 Mock mode - redirecting to:", data.url);
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned from server");
      }
      
    } catch (error) {
      console.error("❌ Payment processing failed:", error);
      setError("Payment system is currently unavailable. Please try again later or contact support.");
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Only free plans should use the form submission
    if (initialPlan !== "free") {
      handlePaymentRedirect(initialPlan as "parent" | "teacher");
      return;
    }

    try {
      console.log("Free signup submitted:", formData);
      // Your free signup logic here
    } catch (err) {
      setError("An error occurred during signup");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    loginWithGoogle();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const switchView = (view: "signup" | "signin") => {
    setCurrentView(view);
    setError("");
  };

  if (!isOpen) return null;

  // For paid plans, show email collection and payment button
  if (initialPlan && initialPlan !== "free") {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="close-button" onClick={onClose}>×</button>
          <h2>Start Your {initialPlan === 'parent' ? 'Parent' : 'Teacher'} Subscription</h2>
          <p>Enter your email to continue to secure checkout</p>
          
          <form onSubmit={(e) => { e.preventDefault(); handlePaymentRedirect(initialPlan as "parent" | "teacher"); }}>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your email address"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <button type="submit" disabled={isLoading || !formData.email}>
              {isLoading ? "Processing..." : `Continue to Payment - $${initialPlan === 'parent' ? '7.99' : '14.99'}/month`}
            </button>
          </form>

          {error && (
            <div className="error-message">
              <p>{error}</p>
            </div>
          )}

          <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
            <p>✓ Secure payment via Stripe</p>
            <p>✓ Cancel anytime</p>
            <p>✓ 7-day free trial available</p>
          </div>
        </div>
      </div>
    );
  }

  // Only show signup form for free plan
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <h2>Start Free</h2>
        <p>Create your free account to get started</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Loading..." : "Create Free Account"}
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}
      </div>
    </div>
  );
};

export default GetStartedModal;
