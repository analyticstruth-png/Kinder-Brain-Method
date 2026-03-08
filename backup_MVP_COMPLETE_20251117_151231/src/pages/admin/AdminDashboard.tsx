// src/pages/admin/AdminDashboard.tsx
import React, { useState, useEffect } from 'react';
import api from "../../lib/api";

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    blogPosts: 0,
    users: 0,
    activities: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch blog posts count
      const blogsResponse = await api.get('/admin/blogs');
      const blogPosts = (blogsResponse.data as any[]).length;

      // For now, using mock data for users and activities
      // You'll need to create these endpoints on your backend
      setStats({
        blogPosts,
        users: 45, // Mock data - replace with real API call
        activities: 28 // Mock data - replace with real API call
      });
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginTop: '24px'
      }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <h3>Blog Posts</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea', margin: '10px 0' }}>{stats.blogPosts}</p>
          <p style={{ color: '#718096', fontSize: '0.9rem' }}>Total Posts</p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <h3>Users</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea', margin: '10px 0' }}>{stats.users}</p>
          <p style={{ color: '#718096', fontSize: '0.9rem' }}>Registered Users</p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <h3>Activities</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea', margin: '10px 0' }}>{stats.activities}</p>
          <p style={{ color: '#718096', fontSize: '0.9rem' }}>Available Activities</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;