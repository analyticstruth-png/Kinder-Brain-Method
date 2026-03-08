import { useState } from 'react';
import { 
  generateNewsletter, 
  generateActivity, 
  generateLessonPlan 
} from '../../lib/api';

type ContentType = 'newsletter' | 'activity' | 'lessonPlan';

export default function AIFactory() {
  const [activeTab, setActiveTab] = useState<ContentType>('newsletter');
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState('');
  const [title, setTitle] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setGenerating(true);
    try {
      let response;
      switch (activeTab) {
        case 'newsletter':
          response = await generateNewsletter(prompt);
          break;
        case 'activity':
          response = await generateActivity(prompt);
          break;
        case 'lessonPlan':
          response = await generateLessonPlan(prompt);
          break;
        default:
          return;
      }
      
      setResult(response.content || response);
      setTitle(response.title || `Generated ${activeTab}`);
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Failed to generate content. Check console for details.');
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = () => {
    alert(`Save functionality for ${activeTab} would be implemented here`);
  };

  const handleBatchGenerate = () => {
    alert('Batch generation would be implemented based on requirements');
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '24px' }}>
        AI Content Factory
      </h1>
      
      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ borderBottom: '1px solid #e5e7eb' }}>
          <nav style={{ display: 'flex' }}>
            {(['newsletter', 'activity', 'lessonPlan'] as ContentType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '16px 24px',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  borderBottom: '2px solid',
                  borderBottomColor: activeTab === tab ? '#6366f1' : 'transparent',
                  color: activeTab === tab ? '#6366f1' : '#6b7280',
                  background: 'none',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  if (activeTab !== tab) {
                    e.currentTarget.style.color = '#374151';
                  }
                }}
                onMouseOut={(e) => {
                  if (activeTab !== tab) {
                    e.currentTarget.style.color = '#6b7280';
                  }
                }}
              >
                {tab === 'newsletter' && 'Newsletter Generator'}
                {tab === 'activity' && 'Activity Generator'}
                {tab === 'lessonPlan' && 'Lesson Plan Generator'}
              </button>
            ))}
          </nav>
        </div>
        
        <div style={{ padding: '24px' }}>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>
              Prompt for {activeTab === 'newsletter' ? 'Newsletter' : 
                         activeTab === 'activity' ? 'Activity' : 'Lesson Plan'}
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                height: '120px',
                resize: 'vertical'
              }}
              placeholder={`Enter prompt for generating a ${activeTab}...`}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
            <button
              onClick={handleGenerate}
              disabled={generating || !prompt.trim()}
              style={{
                background: generating || !prompt.trim() ? '#93c5fd' : '#2563eb',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '6px',
                border: 'none',
                cursor: generating || !prompt.trim() ? 'not-allowed' : 'pointer'
              }}
            >
              {generating ? 'Generating...' : 'Generate'}
            </button>
            
            <button
              onClick={handleBatchGenerate}
              style={{
                background: '#7c3aed',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Batch Generate
            </button>
          </div>
          
          {result && (
            <div style={{ marginTop: '24px' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '12px' }}>
                Generated Content
              </h3>
              <div style={{ border: '1px solid #d1d5db', borderRadius: '6px', padding: '16px', background: '#f9fafb' }}>
                <h4 style={{ fontWeight: '500', marginBottom: '12px' }}>{title}</h4>
                <div 
                  style={{ maxWidth: 'none', whiteSpace: 'pre-wrap' }}
                  dangerouslySetInnerHTML={{ __html: result }}
                />
              </div>
              
              <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
                <button
                  onClick={handleSave}
                  style={{
                    background: '#059669',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Save {activeTab === 'newsletter' ? 'Newsletter' : 
                       activeTab === 'activity' ? 'Activity' : 'Lesson Plan'}
                </button>
                
                <button
                  onClick={() => {
                    setResult('');
                    setPrompt('');
                  }}
                  style={{
                    background: '#4b5563',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Clear
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}