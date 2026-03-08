// src/hooks/useBlogs.ts
import { useState, useEffect } from 'react';
import api from '../lib/api';
import { BlogPost } from '../types';

export const useBlogs = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/blogs');
      setBlogs(response.data as BlogPost[]);
    } catch (err) {
      setError('Failed to fetch blogs');
      console.error('Error fetching blogs:', err);
    } finally {
      setLoading(false);
    }
  };

  const createBlog = async (blogData: Partial<BlogPost>) => {
    try {
      const response = await api.post('/admin/blogs', blogData);
      const newBlog = response.data as BlogPost;
      setBlogs(prev => [newBlog, ...prev]);
      return newBlog;
    } catch (err) {
      setError('Failed to create blog');
      console.error('Error creating blog:', err);
      throw err;
    }
  };

  const updateBlog = async (id: number, blogData: Partial<BlogPost>) => {
    try {
      const response = await api.put(`/admin/blogs/${id}`, blogData);
      const updatedBlog = response.data as BlogPost;
      setBlogs(prev => prev.map(blog => blog.id === id ? updatedBlog : blog));
      return updatedBlog;
    } catch (err) {
      setError('Failed to update blog');
      console.error('Error updating blog:', err);
      throw err;
    }
  };

  const deleteBlog = async (id: number) => {
    try {
      await api.delete(`/admin/blogs/${id}`);
      setBlogs(prev => prev.filter(blog => blog.id !== id));
    } catch (err) {
      setError('Failed to delete blog');
      console.error('Error deleting blog:', err);
      throw err;
    }
  };

  const publishBlog = async (id: number) => {
    try {
      const response = await api.patch(`/admin/blogs/${id}/publish`);
      const updatedBlog = response.data as BlogPost;
      setBlogs(prev => prev.map(blog => blog.id === id ? updatedBlog : blog));
      return updatedBlog;
    } catch (err) {
      setError('Failed to publish blog');
      console.error('Error publishing blog:', err);
      throw err;
    }
  };

  return {
    blogs,
    loading,
    error,
    fetchBlogs,
    createBlog,
    updateBlog,
    deleteBlog,
    publishBlog
  };
};