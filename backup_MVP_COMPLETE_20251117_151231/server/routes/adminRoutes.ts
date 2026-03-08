import express from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../config/database';

const router = express.Router();

// Get all blogs
router.get('/blogs', async (req: AuthRequest, res) => {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(blogs);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
});

// Get single blog
router.get('/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await prisma.blog.findUnique({
      where: { id }
    });
    
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    
    res.json(blog);
  } catch (error) {
    console.error('Error fetching blog:', error);
    res.status(500).json({ error: 'Failed to fetch blog' });
  }
});

// Create blog (without author for now)
router.post('/blogs', async (req, res) => {
  try {
    const { title, content, excerpt, published } = req.body;
    
    const blog = await prisma.blog.create({
      data: {
        title,
        content,
        excerpt: excerpt || '',
        published: published || false,
        isAiGenerated: false
      }
    });
    
    res.json(blog);
  } catch (error) {
    console.error('Error creating blog:', error);
    res.status(500).json({ error: 'Failed to create blog' });
  }
});

// Update blog
router.put('/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, excerpt, published } = req.body;
    
    const blog = await prisma.blog.update({
      where: { id },
      data: {
        title,
        content,
        excerpt,
        published
      }
    });
    
    res.json(blog);
  } catch (error) {
    console.error('Error updating blog:', error);
    res.status(500).json({ error: 'Failed to update blog' });
  }
});

// Delete blog
router.delete('/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.blog.delete({
      where: { id }
    });
    
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('Error deleting blog:', error);
    res.status(500).json({ error: 'Failed to delete blog' });
  }
});

export default router;
