import { Router, Request, Response } from 'express';
import { BlogService } from '../services/blogService';
import { AIBlogGenerator } from '../services/aiBlogGenerator';
import { OpenAI } from 'openai';

const router = Router();

// POST /api/ai/generate-blog - Generate blog content for admin panel (does not auto-save)
router.post('/generate-blog', async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      console.log('❌ Missing prompt in admin blog request');
      return res.status(400).json({ error: 'Prompt is required' });
    }

    console.log('🔄 Admin AI Blog Generation Request:', { prompt });

    // Generate AI content using your existing service
    const content = await AIBlogGenerator.generatePost(prompt, 'educational');
    const title = AIBlogGenerator.extractTitle(content);
    const excerpt = AIBlogGenerator.extractExcerpt(content);

    console.log('✅ AI Content Generated for Admin');

    // Return the content without saving to database - let admin decide when to save
    res.json({
      title,
      excerpt, 
      content,
      status: 'draft',
      is_ai_generated: true
    });
    
  } catch (error) {
    console.error('❌ Admin AI Generation Error:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

// POST /api/ai/generate-and-save - Generate and store AI content (separate endpoint to avoid conflict)
router.post('/generate-and-save', async (req: Request, res: Response) => {
  try {
    const { topic, style } = req.body;
    
    if (!topic) {
      console.log('❌ Missing topic in request');
      return res.status(400).json({ error: 'Topic is required' });
    }

    console.log('🔄 AI Generation Request:', { topic, style });

    // Generate AI content
    const content = await AIBlogGenerator.generatePost(topic, style || 'educational');
    console.log('✅ AI Content Generated (first 100 chars):', content.substring(0, 100) + '...');

    // Extract title and excerpt
    const title = AIBlogGenerator.extractTitle(content);
    const excerpt = AIBlogGenerator.extractExcerpt(content);
    const slug = generateSlug(title);

    console.log('📝 Extracted Details:', { title, excerpt, slug });

    // Store the AI-generated content in PostgreSQL - FIXED: Added isAiGenerated property
    const aiPost = await BlogService.createPost({
      title,
      content,
      excerpt,
      isAiGenerated: true, // Fixed property name (camelCase)
      published: false
    });

    console.log('💾 AI Post Saved to Database. ID:', aiPost.id);
    
    res.json(aiPost);
  } catch (error) {
    console.error('❌ AI Generation FULL ERROR:', error);
    res.status(500).json({ error: 'Failed to generate and store AI content' });
  }
});

// POST /api/ai/generate-newsletter - Generate newsletter content
router.post('/generate-newsletter', async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'OpenAI API key not configured' });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `You are a child development expert creating email newsletters for parents and teachers of children aged 0-5.
          Return JSON with these exact fields: 
          {
            "title": "engaging newsletter title",
            "content": "full newsletter content with sections", 
            "preview": "short preview text"
          }
          Make it engaging, practical, and evidence-based.`
        },
        {
          role: "user",
          content: `Create a newsletter about: ${prompt}`
        }
      ],
      response_format: { type: "json_object" }
    });

    const generatedContent = JSON.parse(completion.choices[0].message.content || '{}');
    
    // Ensure consistent response format with other endpoints
    res.json({
      title: generatedContent.title || `Newsletter: ${prompt.substring(0, 30)}...`,
      content: generatedContent.content || '',
      preview: generatedContent.preview || ''
    });
    
  } catch (error) {
    console.error('❌ Newsletter generation error:', error);
    res.status(500).json({ error: 'Failed to generate newsletter' });
  }
});

// POST /api/ai/generate-activity - Generate educational activity
router.post('/generate-activity', async (req: Request, res: Response) => {
  try {
    const { prompt, ageRange } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'OpenAI API key not configured' });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `Create educational activities for children aged 0-5. Return JSON with these exact fields:
          {
            "title": "activity title",
            "content": "detailed activity description with materials, instructions, and learning objectives",
            "age_range": "appropriate age range"
          }
          Focus on hands-on, developmentally appropriate activities.`
        },
        {
          role: "user",
          content: `Create a ${ageRange || '3-5 years'} activity about: ${prompt}`
        }
      ],
      response_format: { type: "json_object" }
    });

    const generatedContent = JSON.parse(completion.choices[0].message.content || '{}');
    
    // Ensure consistent response format
    res.json({
      title: generatedContent.title || `Activity: ${prompt.substring(0, 30)}...`,
      content: generatedContent.content || '',
      age_range: generatedContent.age_range || (ageRange || '3-5 years')
    });
    
  } catch (error) {
    console.error('❌ Activity generation error:', error);
    res.status(500).json({ error: 'Failed to generate activity' });
  }
});

// POST /api/ai/generate-lesson-plan - Generate lesson plan
router.post('/generate-lesson-plan', async (req: Request, res: Response) => {
  try {
    const { prompt, duration } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'OpenAI API key not configured' });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `Create comprehensive lesson plans for early childhood education (ages 0-5). Return JSON with these exact fields:
          {
            "title": "lesson plan title",
            "content": "comprehensive lesson plan with objectives, materials, activities, assessment, and extensions",
            "duration": "estimated duration"
          }`
        },
        {
          role: "user",
          content: `Create a ${duration || '30 minute'} lesson plan about: ${prompt}`
        }
      ],
      response_format: { type: "json_object" }
    });

    const generatedContent = JSON.parse(completion.choices[0].message.content || '{}');
    
    // Ensure consistent response format
    res.json({
      title: generatedContent.title || `Lesson Plan: ${prompt.substring(0, 30)}...`,
      content: generatedContent.content || '',
      duration: generatedContent.duration || (duration || '30 minutes')
    });
    
  } catch (error) {
    console.error('❌ Lesson plan generation error:', error);
    res.status(500).json({ error: 'Failed to generate lesson plan' });
  }
});

// Helper function to generate slug
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export default router;