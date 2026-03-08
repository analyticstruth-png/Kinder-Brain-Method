import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get all resources
router.get('/', async (req, res) => {
  try {
    const resources = await prisma.resource.findMany({
      where: { isPremium: false }
    });
    res.json(resources);
  } catch (error) {
    console.error('Failed to fetch resources:', error);
    res.status(500).json({ error: 'Failed to fetch resources' });
  }
});

// Get resource by ID
router.get('/:id', async (req, res) => {
  try {
    const resource = await prisma.resource.findUnique({
      where: { id: req.params.id }
    });
    
    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }
    
    res.json(resource);
  } catch (error) {
    console.error('Failed to fetch resource:', error);
    res.status(500).json({ error: 'Failed to fetch resource' });
  }
});

// Get resources by category
router.get('/category/:category', async (req, res) => {
  try {
    const resources = await prisma.resource.findMany({
      where: { 
        category: req.params.category,
        isPremium: false
      }
    });
    res.json(resources);
  } catch (error) {
    console.error('Failed to fetch resources by category:', error);
    res.status(500).json({ error: 'Failed to fetch resources by category' });
  }
});

export default router;