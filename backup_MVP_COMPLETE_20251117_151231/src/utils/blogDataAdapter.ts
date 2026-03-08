// src/utils/blogDataAdapter.ts

// Add the missing generateSlug function
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export const adaptBlogData = (blog: any) => ({
  // Map new fields to old expected fields
  id: blog.id,
  title: blog.title,
  content: blog.content,
  excerpt: blog.excerpt || '',
  slug: blog.slug || generateSlug(blog.title),
  created_at: blog.createdAt, // Map to old field name
  updated_at: blog.updatedAt, // Map to old field name
  tags: blog.tags || [],
  image: blog.image || '/blog/default-image.jpg',
  readTime: blog.readTime || '5 min read'
});