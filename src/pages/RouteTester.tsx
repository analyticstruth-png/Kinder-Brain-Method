import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const RouteTester: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    console.log('🧭 [RouteTester] Mounted at:', location.pathname);
    console.log('🧭 [RouteTester] Location state:', location.state);
    console.log('🧭 [RouteTester] Current localStorage:', localStorage.getItem('freeUser'));
  }, [location]);

  const testAllRoutes = () => {
    const routes = [
      '/',
      '/free-dashboard', 
      '/free-dashboard-public',
      '/debug-landing'
    ];

    routes.forEach(route => {
      console.log(`🧭 Testing route: ${route}`);
      
      // Set test data for protected routes
      if (route === '/free-dashboard') {
        localStorage.setItem('freeUser', JSON.stringify({
          email: 'route@tester.com',
          isFreeUser: true,
          testedAt: new Date().toISOString()
        }));
      }
      
      setTimeout(() => {
        console.log(`🔄 Navigating to: ${route}`);
        navigate(route);
      }, 1000);
    });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>🧭 Route Tester</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={testAllRoutes} style={{ padding: '10px', margin: '5px' }}>
          Test All Routes
        </button>
        
        <button onClick={() => {
          localStorage.clear();
          console.log('🗑️ Cleared all localStorage');
          navigate('/');
        }} style={{ padding: '10px', margin: '5px' }}>
          Clear Storage & Go Home
        </button>
      </div>

      <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '10px' }}>
        <h3>Current Route Info:</h3>
        <p><strong>Path:</strong> {location.pathname}</p>
        <p><strong>State:</strong> {JSON.stringify(location.state)}</p>
        <p><strong>freeUser Data:</strong> {localStorage.getItem('freeUser') || 'None'}</p>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>Quick Navigation:</h3>
        <button onClick={() => navigate('/')} style={{ margin: '5px' }}>Home</button>
        <button onClick={() => {
          localStorage.setItem('freeUser', JSON.stringify({ test: true }));
          navigate('/free-dashboard');
        }} style={{ margin: '5px' }}>Free Dashboard</button>
        <button onClick={() => navigate('/free-dashboard-public')} style={{ margin: '5px' }}>Public Dashboard</button>
        <button onClick={() => navigate('/debug-landing')} style={{ margin: '5px' }}>Debug Landing</button>
      </div>
    </div>
  );
};

export default RouteTester;
