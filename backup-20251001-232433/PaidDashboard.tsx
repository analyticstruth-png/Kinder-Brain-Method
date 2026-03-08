import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const PaidDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const setup = searchParams.get('setup');
  const plan = searchParams.get('plan');
  const success = searchParams.get('success');

  console.log('💰 PaidDashboard loaded:', { user, setup, plan, success });

  useEffect(() => {
    // If user is logged in and this is a success page, maybe redirect to proper dashboard
    if (user && success === 'true' && window.location.pathname === '/app/welcome') {
      console.log('🔄 User is logged in, redirecting to protected dashboard');
      navigate('/app/dashboard?success=true&plan=' + plan);
    }
  }, [user, success, plan, navigate]);

  // Show different content based on auth status and URL
  const isWelcomePage = window.location.pathname === '/app/welcome';
  const isDashboardPage = window.location.pathname === '/app/dashboard';

  return (
    <div className="container">
      <div className="content-box">
        {/* Header based on page type */}
        {isWelcomePage && (
          <h1>🎉 Welcome to Kinder Brain Development!</h1>
        )}
        {isDashboardPage && (
          <h1>📊 Your Dashboard</h1>
        )}
        
        {/* Success message for payments */}
        {success === 'true' && (
          <div style={{ 
            background: '#d4edda', 
            border: '1px solid #c3e6cb',
            color: '#155724',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            <h2>✅ Payment Successful!</h2>
            <p>Thank you for subscribing to the <strong>{plan}</strong> plan.</p>
            {!user && (
              <p><em>Create an account to save your progress and access from any device.</em></p>
            )}
          </div>
        )}
        
        {/* Setup password section */}
        {setup === 'password' && !user && (
          <div style={{ 
            background: '#fff3cd', 
            border: '1px solid #ffeaa7',
            color: '#856404',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            <h2>🔐 Complete Your Account Setup</h2>
            <p>Create an account to secure your subscription and save progress.</p>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button 
                className="btn-primary"
                onClick={() => navigate('/register?from=checkout')}
              >
                Create Account
              </button>
              <button 
                className="btn-secondary"
                onClick={() => navigate('/free-dashboard')}
              >
                Skip for Now
              </button>
            </div>
          </div>
        )}
        
        {/* Different content based on auth status */}
        {!user && isWelcomePage && (
          <div className="guest-content">
            <h3>Get Started with Your Subscription</h3>
            <div className="feature-list">
              <p>✅ <strong>Full Game Library</strong> - All cognitive development games unlocked</p>
              <p>✅ <strong>Progress Tracking</strong> - Monitor learning journey</p>
              <p>✅ <strong>Premium Worksheets</strong> - Download and print activities</p>
              {plan === 'teacher' && <p>✅ <strong>Classroom Tools</strong> - Student management</p>}
            </div>
            
            <div style={{ marginTop: '2rem' }}>
              <h4>Recommended Next Steps:</h4>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                <button 
                  className="btn-primary"
                  onClick={() => navigate('/free-dashboard')}
                >
                  🎮 Start Playing Games
                </button>
                <button 
                  className="btn-secondary"
                  onClick={() => navigate('/register?from=checkout')}
                >
                  📝 Create Account
                </button>
              </div>
            </div>
          </div>
        )}
        
        {user && (
          <div className="user-content">
            <h3>Welcome back, {user.email}!</h3>
            <div style={{ background: '#e9ecef', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
              <p><strong>Subscription:</strong> {plan || user.subscription?.plan || 'Active'} Plan</p>
              <p><strong>Status:</strong> Active ✅</p>
            </div>
            
            <div className="action-buttons" style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button 
                className="btn-primary"
                onClick={() => navigate('/free-dashboard')}
              >
                🎮 Play Learning Games
              </button>
              <button 
                className="btn-secondary"
                onClick={() => navigate('/programs')}
              >
                📚 Explore Programs
              </button>
              <button 
                className="btn-tertiary"
                onClick={() => navigate('/activities')}
              >
                🧩 View Activities
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaidDashboard;