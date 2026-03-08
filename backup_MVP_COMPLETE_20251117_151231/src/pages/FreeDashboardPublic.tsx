import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const FreeDashboardPublic: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    console.log('🎮 [FreeDashboardPublic] Component mounted');
    console.log('🔍 [FreeDashboardPublic] Current freeUser:', localStorage.getItem('freeUser'));
  }, []);

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Comic Sans MS, cursive, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      color: 'white'
    }}>
      <div style={{ 
        maxWidth: '800px', 
        margin: '0 auto',
        background: 'rgba(255,255,255,0.95)',
        borderRadius: '20px',
        padding: '30px',
        color: '#333',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}>
        <button 
          onClick={handleBackToHome}
          style={{
            background: '#ff6b6b',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '10px',
            cursor: 'pointer',
            marginBottom: '20px',
            fontFamily: 'Comic Sans MS, cursive, sans-serif'
          }}
        >
          ← Back to Home
        </button>
        
        <h1 style={{ 
          textAlign: 'center', 
          color: '#4a7a2d',
          fontSize: '2.5em',
          marginBottom: '10px'
        }}>
          🎮 Free Games Dashboard
        </h1>
        
        <p style={{ 
          textAlign: 'center', 
          fontSize: '1.2em',
          marginBottom: '30px',
          color: '#666'
        }}>
          Welcome! Enjoy your free educational games and resources.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div style={{
            background: '#e3f2fd',
            padding: '20px',
            borderRadius: '15px',
            textAlign: 'center'
          }}>
            <h3>🧠 Memory Games</h3>
            <p>Improve working memory and concentration</p>
          </div>
          
          <div style={{
            background: '#f3e5f5',
            padding: '20px',
            borderRadius: '15px',
            textAlign: 'center'
          }}>
            <h3>🔍 Pattern Recognition</h3>
            <p>Develop logical thinking skills</p>
          </div>
          
          <div style={{
            background: '#e8f5e8',
            padding: '20px',
            borderRadius: '15px',
            textAlign: 'center'
          }}>
            <h3>🎯 Focus Training</h3>
            <p>Enhance attention and concentration</p>
          </div>
        </div>

        <div style={{
          background: '#fff3cd',
          padding: '20px',
          borderRadius: '15px',
          border: '2px dashed #ffc107'
        }}>
          <h3>📥 Download Your Free Resources</h3>
          <ul>
            <li>🎯 Cognitive Development Checklist</li>
            <li>📚 Learning Activity Guide</li>
            <li>🧩 Printable Brain Games</li>
          </ul>
          <button style={{
            background: '#4a7a2d',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '1.1em',
            marginTop: '10px'
          }}>
            Download All Resources 📦
          </button>
        </div>
      </div>
    </div>
  );
};

export default FreeDashboardPublic;
