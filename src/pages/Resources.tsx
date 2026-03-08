import { useState } from "react";
import { Link } from "react-router-dom";
import "./Resources.css";

export default function Resources() {
  const [resources] = useState([
    {
      title: "Memory Match Game",
      description: "Printable card game to boost working memory",
      image: "🃏",
      link: "/printables/memory-worksheet.html",
      category: "Cognitive Skills"
    },
    {
      title: "Pattern Recognition Cards", 
      description: "Develop logical thinking with visual patterns",
      image: "🔍",
      link: "/printables/pattern-cards.html",
      category: "Logical Thinking"
    },
    {
      title: "Counting Worksheets",
      description: "Fun counting activities for early math skills",
      image: "🔢",
      link: "/printables/counting-worksheets.html",
      category: "Math Skills"
    }
  ]);

  return (
    <div className="resources-container">
      {/* Back to Home Button */}
      <div className="page-header">
        <Link to="/" className="home-link">
          &larr; Back to Home
        </Link>
      </div>

      <div className="resources-header">
        <h1>📚 Learning Resources</h1>
        <p>Printable worksheets, activities, and guides for cognitive development</p>
      </div>
      
      <div className="resources-grid">
        {resources.map((resource, index) => (
          <div key={index} className="resource-card">
            <h3>{resource.image} {resource.title}</h3>
            <p>{resource.description}</p>
            <span className="resource-category">
              {resource.category}
            </span>
            <div className="resource-actions">
              <a 
                href={resource.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="resource-button"
              >
                📄 View Worksheet
              </a>
              <a 
                href={resource.link} 
                download
                className="resource-button download-button"
              >
                ⬇️ Download
              </a>
            </div>
          </div>
        ))}
        
        {/* Coming Soon Card */}
        <div className="resource-card coming-soon">
          <h3>🌟 More Resources Coming Soon!</h3>
          <p>We're constantly adding new educational materials</p>
          <span className="resource-category">Coming Soon</span>
        </div>
      </div>

      {/* Information Section */}
      <div className="resources-info">
        <div className="info-card">
          <h4>How to Use These Resources</h4>
          <ol>
            <li><strong>Print</strong> the worksheets on standard paper</li>
            <li><strong>Laminate</strong> for durability (optional but recommended)</li>
            <li><strong>Use dry-erase markers</strong> for reusable practice</li>
            <li><strong>Start with 10-15 minute sessions</strong> to maintain engagement</li>
          </ol>
        </div>
      </div>
    </div>
  );
}