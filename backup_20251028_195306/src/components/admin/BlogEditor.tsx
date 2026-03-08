import { useState, useEffect } from 'react';
import { BlogPost } from '../../types';
import { generateBlog, adminCreateBlog, adminUpdateBlog } from '../../lib/api';

interface BlogEditorProps {
  blog?: BlogPost | null;
  onSave: () => void;
  onCancel: () => void;
}

export default function BlogEditor({ blog, onSave, onCancel }: BlogEditorProps) {
  const [title, setTitle] = useState(blog?.title || '');
  const [content, setContent] = useState(blog?.content || '');
  const [status, setStatus] = useState(blog?.published ? 'published' : 'draft');
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [prompt, setPrompt] = useState('');

  useEffect(() => {
    if (blog) {
      setTitle(blog.title);
      setContent(blog.content);
      setStatus(blog.published ? 'published' : 'draft');
    } else {
      setTitle('');
      setContent('');
      setStatus('draft');
    }
  }, [blog]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setGenerating(true);
    try {
      const generatedContent = await generateBlog(prompt);
      setContent(generatedContent.content);
      setTitle(generatedContent.title || 'Generated Blog Post');
    } catch (error) {
      console.error('Error generating blog:', error);
      alert('Failed to generate blog content');
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      alert('Please provide both title and content');
      return;
    }

    setSaving(true);
    try {
      const blogData = { 
        title, 
        content, 
        published: status === 'published' 
      };

      if (blog) {
        // Update existing blog - convert ID to string
        await adminUpdateBlog(blog.id.toString(), blogData);
      } else {
        // Create new blog
        await adminCreateBlog(blogData);
      }
      onSave();
    } catch (error) {
      console.error('Error saving blog:', error);
      alert('Failed to save blog');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">
        {blog ? 'Edit Blog Post' : 'Create New Blog Post'}
      </h2>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Enter blog title"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">AI Prompt</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="flex-1 p-2 border rounded"
            placeholder="Enter prompt for AI generation"
          />
          <button
            onClick={handleGenerate}
            disabled={generating || !prompt.trim()}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-blue-300"
          >
            {generating ? 'Generating...' : 'Generate'}
          </button>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 border rounded min-h-[300px]"
          placeholder="Blog content"
          required
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={onCancel}
          className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          disabled={saving || !title.trim() || !content.trim()}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-green-300"
        >
          {saving ? 'Saving...' : blog ? 'Update' : 'Create'}
        </button>
      </div>
    </div>
  );
}