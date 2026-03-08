// src/types.ts
export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: string;
  status: string;
  is_ai_generated: boolean;
  tags: string[];
  created_at: string;
  published_at: string | null;
  updated_at: string;
  published?: boolean; // Added for compatibility
  createdAt?: string;  // Added for compatibility
}