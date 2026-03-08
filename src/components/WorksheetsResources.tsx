import React, { useState } from 'react';
import { Download, FileText, BookOpen, Printer, Star } from 'lucide-react';
import './WorksheetsResources.css';

const WorksheetsResources: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState('preschool');
  
  const gradeLevels = [
    { id: 'preschool', name: 'Preschool (Ages 3-5)', color: '#ef4444' },
    { id: 'kindergarten', name: 'Kindergarten (Ages 5-6)', color: '#f59e0b' },
    { id: 'early-elementary', name: 'Early Elementary (Ages 6-8)', color: '#10b981' },
    { id: 'upper-elementary', name: 'Upper Elementary (Ages 8-12)', color: '#3b82f6' }
  ];

  const worksheets = {
    preschool: [
      { 
        id: 1, 
        title: 'Alphabet Tracing', 
        description: 'Practice writing letters A-Z',
        type: 'writing',
        pages: 5,
        premium: false,
        downloadUrl: '#'
      },
      { 
        id: 2, 
        title: 'Number Recognition', 
        description: 'Learn numbers 1-10 with fun activities',
        type: 'math',
        pages: 8,
        premium: false,
        downloadUrl: '#'
      },
      { 
        id: 3, 
        title: 'Shape Matching', 
        description: 'Match shapes and colors',
        type: 'cognitive',
        pages: 6,
        premium: true,
        downloadUrl: '#'
      }
    ],
    kindergarten: [
      { 
        id: 4, 
        title: 'Beginning Sounds', 
        description: 'Phonics and letter sounds',
        type: 'reading',
        pages: 7,
        premium: false,
        downloadUrl: '#'
      },
      { 
        id: 5, 
        title: 'Simple Addition', 
        description: 'Basic math with pictures',
        type: 'math',
        pages: 10,
        premium: false,
        downloadUrl: '#'
      },
      { 
        id: 6, 
        title: 'Sight Words', 
        description: 'Common word recognition',
        type: 'reading',
        pages: 12,
        premium: true,
        downloadUrl: '#'
      }
    ],
    'early-elementary': [
      { 
        id: 7, 
        title: 'Reading Comprehension', 
        description: 'Short stories with questions',
        type: 'reading',
        pages: 15,
        premium: false,
        downloadUrl: '#'
      },
      { 
        id: 8, 
        title: 'Multiplication Basics', 
        description: 'Times tables practice',
        type: 'math',
        pages: 12,
        premium: false,
        downloadUrl: '#'
      },
      { 
        id: 9, 
        title: 'Science Experiments', 
        description: 'Simple home science activities',
        type: 'science',
        pages: 8,
        premium: true,
        downloadUrl: '#'
      }
    ],
    'upper-elementary': [
      { 
        id: 10, 
        title: 'Advanced Reading', 
        description: 'Chapter book guides',
        type: 'reading',
        pages: 20,
        premium: false,
        downloadUrl: '#'
      },
      { 
        id: 11, 
        title: 'Fractions & Decimals', 
        description: 'Math concept practice',
        type: 'math',
        pages: 15,
        premium: false,
        downloadUrl: '#'
      },
      { 
        id: 12, 
        title: 'Writing Prompts', 
        description: 'Creative writing exercises',
        type: 'writing',
        pages: 10,
        premium: true,
        downloadUrl: '#'
      }
    ]
  };

  const lessonPlans = [
    {
      id: 1,
      title: 'Weekly Reading Plan',
      subject: 'Reading',
      grade: 'K-2',
      duration: '5 days',
      objectives: ['Letter recognition', 'Phonics practice', 'Reading comprehension']
    },
    {
      id: 2,
      title: 'Math Foundations',
      subject: 'Mathematics',
      grade: 'Preschool',
      duration: '4 weeks',
      objectives: ['Number sense', 'Basic counting', 'Shape identification']
    },
    {
      id: 3,
      title: 'Science Discovery',
      subject: 'Science',
      grade: '3-5',
      duration: '2 weeks',
      objectives: ['Scientific method', 'Observation skills', 'Critical thinking']
    }
  ];

  const handleDownload = (worksheet: any) => {
    if (worksheet.premium) {
      alert('🎓 Premium Worksheet!\n\nThis worksheet is available with your Family Plan subscription.');
    } else {
      alert(`📄 Downloading "${worksheet.title}"\n\nThis would download the PDF worksheet.`);
    }
  };

  return (
    <div className="worksheets-resources">
      <div className="section-header">
        <h2><FileText size={20} /> Worksheets & Resources</h2>
        <span className="resources-count">50+ resources available</span>
      </div>

      {/* Grade Level Selector */}
      <div className="grade-selector">
        <h4>Select Grade Level:</h4>
        <div className="grade-buttons">
          {gradeLevels.map(grade => (
            <button
              key={grade.id}
              className={`grade-button ${selectedGrade === grade.id ? 'active' : ''}`}
              onClick={() => setSelectedGrade(grade.id)}
              style={{ '--grade-color': grade.color } as any}
            >
              {grade.name}
            </button>
          ))}
        </div>
      </div>

      {/* Worksheets Grid */}
      <div className="worksheets-section">
        <h3>📝 Printable Worksheets</h3>
        <div className="worksheets-grid">
          {worksheets[selectedGrade as keyof typeof worksheets]?.map(worksheet => (
            <div key={worksheet.id} className={`worksheet-card ${worksheet.premium ? 'premium' : ''}`}>
              <div className="worksheet-header">
                <h4>{worksheet.title}</h4>
                {worksheet.premium && <Star size={16} className="premium-badge" />}
              </div>
              <p className="worksheet-description">{worksheet.description}</p>
              <div className="worksheet-meta">
                <span className="worksheet-type">{worksheet.type}</span>
                <span className="worksheet-pages">{worksheet.pages} pages</span>
              </div>
              <button 
                className="download-button"
                onClick={() => handleDownload(worksheet)}
              >
                <Download size={16} />
                {worksheet.premium ? 'Premium' : 'Download PDF'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Lesson Plans */}
      <div className="lesson-plans-section">
        <h3><BookOpen size={20} /> Lesson Plans</h3>
        <div className="lesson-plans-grid">
          {lessonPlans.map(plan => (
            <div key={plan.id} className="lesson-plan-card">
              <div className="plan-header">
                <h4>{plan.title}</h4>
                <span className="plan-grade">{plan.grade}</span>
              </div>
              <div className="plan-meta">
                <span className="plan-subject">{plan.subject}</span>
                <span className="plan-duration">{plan.duration}</span>
              </div>
              <div className="plan-objectives">
                <h5>Learning Objectives:</h5>
                <ul>
                  {plan.objectives.map((objective, index) => (
                    <li key={index}>{objective}</li>
                  ))}
                </ul>
              </div>
              <button className="view-plan-button">
                <FileText size={16} />
                View Lesson Plan
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="resources-note">
        <p>✨ <strong>Family Plan Benefit:</strong> Access all premium worksheets and comprehensive lesson plans!</p>
      </div>
    </div>
  );
};

export default WorksheetsResources;
