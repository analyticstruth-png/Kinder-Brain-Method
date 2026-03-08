import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const DebugLanding: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const navigate = useNavigate();

  const testNavigation = (testType: string) => {
    console.log(`🧪 TEST: ${testType}`);
    
    const testData = {
      email: 'test@debug.com',
      accessDate: new Date().toISOString(),
      isFreeUser: true,
      testType: testType
    };
    
    console.log('💾 Setting localStorage:', testData);
    localStorage.setItem('freeUser', JSON.stringify(testData));
    
    // Verify immediately
    const stored = localStorage.getItem('freeUser');
    console.log('🔍 Stored verification:', stored);
    
    console.log('🔄 Calling navigate(/free-dashboard)...');
    
    // Test different navigation methods
    if (testType === 'direct') {
      navigate('/free-dashboard');
    } else if (testType === 'replace') {
      navigate('/free-dashboard', { replace: true });
    } else if (testType === 'window') {
      window.location.href = '/free-dashboard';
    }
  };

  const handleFreeSignup = () => {
    console.log('📧 Email submitted:', email);
    
    if (email && email.includes('@')) {
      const userData = {
        email: email,
        accessDate: new Date().toISOString(),
        isFreeUser: true
      };
      
      console.log('💾 Setting localStorage for real user:', userData);
      localStorage.setItem('freeUser', JSON.stringify(userData));
      
      // Force a state update and then navigate
      setTimeout(() => {
        console.log('🔄 Navigating after timeout...');
        navigate('/free-dashboard');
      }, 50);
    }
  };

  return (
    <div className="fun-body">
      <section className="hero-section-simple">
        <div className="hero-content-simple">
          <h1>🔧 Debug Mode - Free Dashboard Test</h1>
          <p>Testing navigation to free dashboard</p>
        </div>
      </section>

      <section className="game-demo-section">
        <div className="game-demo-container">
          <div className="game-demo-white-box">
            <div style={{ padding: '20px', textAlign: 'center' }}>
              
              <h3>🧪 Navigation Tests</h3>
              
              <div style={{ marginBottom: '20px', padding: '15px', background: '#f0f8ff', borderRadius: '10px' }}>
                <h4>Test Methods:</h4>
                <button onClick={() => testNavigation('direct')} style={{ margin: '5px', padding: '10px' }}>
                  Test 1: Direct Navigate
                </button>
                <button onClick={() => testNavigation('replace')} style={{ margin: '5px', padding: '10px' }}>
                  Test 2: Replace Navigate
                </button>
                <button onClick={() => testNavigation('window')} style={{ margin: '5px', padding: '10px' }}>
                  Test 3: Window Location
                </button>
              </div>

              <div style={{ marginBottom: '20px', padding: '15px', background: '#f0f0f0', borderRadius: '10px' }}>
                <h4>Real Email Signup:</h4>
                <input
                  type="email"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ padding: '10px', margin: '5px', width: '200px' }}
                />
                <button onClick={handleFreeSignup} style={{ padding: '10px', margin: '5px' }}>
                  Get Free Games 🎮
                </button>
              </div>

              <div style={{ padding: '15px', background: '#fff3cd', borderRadius: '10px' }}>
                <h4>Manual Tests:</h4>
                <p>
                  <a href="/free-dashboard" onClick={(e) => {
                    e.preventDefault();
                    console.log('🔗 Link click - testing...');
                    localStorage.setItem('freeUser', JSON.stringify({ email: 'link@test.com', isFreeUser: true }));
                    navigate('/free-dashboard');
                  }}>
                    Test Link Navigation
                  </a>
                </p>
                <p>
                  <button onClick={() => {
                    console.log('🔍 Current localStorage:', localStorage.getItem('freeUser'));
                  }}>
                    Check Current Storage
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DebugLanding;
