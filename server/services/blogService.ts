// server/services/blogService.ts
import { prisma } from '../config/database';

// Match exactly what Prisma returns
export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  published: boolean;
  isAiGenerated: boolean;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
}

export class BlogService {
  // Get all posts (with optional published filter)
  static async getAllPosts(published?: boolean): Promise<BlogPost[]> {
    try {
      const posts = await prisma.blog.findMany({
        where: published !== undefined ? { published } : {},
        orderBy: { createdAt: 'desc' }
      });
      return posts;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  }

  // Get single post by ID
  static async getPostById(id: string): Promise<BlogPost | null> {
    try {
      const post = await prisma.blog.findUnique({
        where: { id }
      });
      return post;
    } catch (error) {
      console.error('Error fetching post:', error);
      throw error;
    }
  }

  // Create new post
  static async createPost(postData: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt' | 'publishedAt'>): Promise<BlogPost> {
    try {
      const {
        title,
        content,
        excerpt = null,
        published = false,
        isAiGenerated = true
      } = postData;

      const post = await prisma.blog.create({
        data: {
          title,
          content,
          excerpt,
          published,
          isAiGenerated
        }
      });

      return post;
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  }

  // Update post
  static async updatePost(id: string, postData: Partial<Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>>): Promise<BlogPost | null> {
    try {
      const post = await prisma.blog.update({
        where: { id },
        data: postData
      });

      return post;
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    }
  }

  // Delete post
  static async deletePost(id: string): Promise<boolean> {
    try {
      await prisma.blog.delete({
        where: { id }
      });
      return true;
    } catch (error) {
      console.error('Error deleting post:', error);
      throw error;
    }
  }

  // Publish post
  static async publishPost(id: string): Promise<BlogPost | null> {
    try {
      const post = await prisma.blog.update({
        where: { id },
        data: {
          published: true,
          publishedAt: new Date()
        }
      });

      return post;
    } catch (error) {
      console.error('Error publishing post:', error);
      throw error;
    }
  }

  // Unpublish post
  static async unpublishPost(id: string): Promise<BlogPost | null> {
    try {
      const post = await prisma.blog.update({
        where: { id },
        data: {
          published: false,
          publishedAt: null
        }
      });

      return post;
    } catch (error) {
      console.error('Error unpublishing post:', error);
      throw error;
    }
  }
}