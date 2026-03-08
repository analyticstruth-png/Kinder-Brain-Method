// src/components/admin/AdminLayout.tsx
import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: '📊' },
    { name: 'Blog Posts', href: '/admin/blogs', icon: '📝' },
    { name: 'AI Factory', href: '/admin/ai-factory', icon: '🤖' },
    { name: 'Newsletters', href: '/admin/newsletters', icon: '📧' },
    { name: 'Activities', href: '/admin/activities', icon: '🎯' },
    { name: 'Games', href: '/admin/games', icon: '🎮' },
    { name: 'Worksheets', href: '/admin/worksheets', icon: '📄' },
    { name: 'Lesson Plans', href: '/admin/lesson-plans', icon: '📚' },
    { name: 'Users', href: '/admin/users', icon: '👥' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Sidebar */}
      <div style={{ 
        width: '250px', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white', 
        padding: '0' 
      }}>
        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>🧠 Kinder Brain Admin</h2>
        </div>
        <nav style={{ padding: '20px 0' }}>
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 20px',
                color: location.pathname === item.href ? 'white' : 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                borderLeft: '3px solid',
                borderLeftColor: location.pathname === item.href ? 'white' : 'transparent',
                backgroundColor: location.pathname === item.href ? 'rgba(255,255,255,0.15)' : 'transparent'
              }}
            >
              <span style={{ marginRight: '12px', fontSize: '1.1rem' }}>{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '20px' }}>
        <div style={{ 
          background: 'white', 
          borderRadius: '8px', 
          padding: '24px', 
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)', 
          minHeight: 'calc(100vh - 40px)' 
        }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;