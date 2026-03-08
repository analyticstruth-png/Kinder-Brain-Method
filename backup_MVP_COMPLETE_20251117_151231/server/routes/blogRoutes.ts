import express from 'express';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// GET /api/blog/posts - Get all blog posts
router.get('/posts', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM posts 
      ORDER BY created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    res.status(500).json({ error: 'Failed to fetch blog posts' });
  }
});

// GET /api/blog/posts/:slug - Get specific blog post by slug
router.get('/posts/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const result = await pool.query(
      'SELECT * FROM posts WHERE slug = $1',
      [slug]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Blog post not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.status(500).json({ error: 'Failed to fetch blog post' });
  }
});

// POST /api/blog/posts - Create new blog post (protected)
router.post('/posts', authenticateToken, async (req, res) => {
  try {
    const { title, slug, content, excerpt, tags } = req.body;
    
    const result = await pool.query(
      `INSERT INTO posts (title, slug, content, excerpt, tags, user_id) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [title, slug, content, excerpt, tags, 1]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating blog post:', error);
    res.status(500).json({ error: 'Failed to create blog post' });
  }
});

export default router;