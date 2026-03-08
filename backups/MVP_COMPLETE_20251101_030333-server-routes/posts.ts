// server/routes/posts.ts
import express from 'express';
import { BlogService } from '../services/blogService';

const router = express.Router();

// GET all posts (optional published filter)
router.get('/', async (req, res) => {
  try {
    const { published } = req.query;
    let publishedBool: boolean | undefined;
    
    if (published !== undefined) {
      publishedBool = published === 'true';
    }
    
    const posts = await BlogService.getAllPosts(publishedBool);
    res.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET single post by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const post = await BlogService.getPostById(id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST create new post
router.post('/', async (req, res) => {
  try {
    const { title, content, excerpt, published } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const post = await BlogService.createPost({
      title,
      content,
      excerpt: excerpt || '',
      isAiGenerated: false, // Added: false for manually created posts
      published: published || false
    });

    res.status(201).json(post);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT update post
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, excerpt, published, isAiGenerated } = req.body;

    const updatedPost = await BlogService.updatePost(id, {
      title,
      content,
      excerpt,
      isAiGenerated: isAiGenerated !== undefined ? isAiGenerated : false, // Handle optional field
      published
    });

    if (!updatedPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(updatedPost);
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE post
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await BlogService.deletePost(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PATCH publish post
router.patch('/:id/publish', async (req, res) => {
  try {
    const { id } = req.params;
    const publishedPost = await BlogService.publishPost(id);

    if (!publishedPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(publishedPost);
  } catch (error) {
    console.error('Error publishing post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PATCH unpublish post
router.patch('/:id/unpublish', async (req, res) => {
  try {
    const { id } = req.params;
    const unpublishedPost = await BlogService.unpublishPost(id);

    if (!unpublishedPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(unpublishedPost);
  } catch (error) {
    console.error('Error unpublishing post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;