// server/routes/admin/blogPosts.ts
import express from 'express';
import { prisma } from '../../config/database';
import { authenticateToken, requireAdmin } from '../../middleware/auth';

const router = express.Router();

// GET all blog posts (admin view)
router.get('/blogs', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const posts = await prisma.blog.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(posts);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET single blog post
router.get('/blogs/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    const post = await prisma.blog.findUnique({
      where: { id }
    });

    if (!post) {
      return res.status(404).json({ error: 'Blog post not found' });
    }

    res.json(post);
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST create new blog post (AI generated)
router.post('/blogs', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { title, content, published, excerpt } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const post = await prisma.blog.create({
      data: {
        title,
        content,
        excerpt: excerpt || null,
        published: published || false,
        isAiGenerated: true
      }
    });
    
    res.status(201).json(post);
  } catch (error) {
    console.error('Error creating blog post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT update blog post
router.put('/blogs/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, published, excerpt } = req.body;
    
    const post = await prisma.blog.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(content && { content }),
        ...(published !== undefined && { published }),
        ...(excerpt !== undefined && { excerpt }),
        updatedAt: new Date()
      }
    });
    
    res.json(post);
  } catch (error) {
    console.error('Error updating blog post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE blog post
router.delete('/blogs/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.blog.delete({
      where: { id }
    });
    
    res.json({ message: 'Blog post deleted successfully' });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Publish blog post
router.patch('/blogs/:id/publish', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    const post = await prisma.blog.update({
      where: { id },
      data: {
        published: true,
        publishedAt: new Date()
      }
    });
    
    res.json(post);
  } catch (error) {
    console.error('Error publishing blog post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Unpublish blog post
router.patch('/blogs/:id/unpublish', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    const post = await prisma.blog.update({
      where: { id },
      data: {
        published: false,
        publishedAt: null
      }
    });
    
    res.json(post);
  } catch (error) {
    console.error('Error unpublishing blog post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;