import React, { useState } from 'react';
import { Plus, User, Edit2, Trash2 } from 'lucide-react';
import './ChildProfileManager.css';

interface ChildProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
}

const ChildProfileManager: React.FC = () => {
  const [children, setChildren] = useState<ChildProfile[]>([
    { id: '1', name: 'Emma', age: 7, avatar: '👧' },
    { id: '2', name: 'Liam', age: 5, avatar: '👦' }
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newChild, setNewChild] = useState({ name: '', age: 6 });

  const addChild = () => {
    if (newChild.name.trim()) {
      const child: ChildProfile = {
        id: Date.now().toString(),
        name: newChild.name,
        age: newChild.age,
        avatar: newChild.age < 5 ? '👶' : newChild.age < 8 ? '👧' : '🧒'
      };
      setChildren([...children, child]);
      setNewChild({ name: '', age: 6 });
      setShowAddForm(false);
    }
  };

  const removeChild = (id: string) => {
    setChildren(children.filter(child => child.id !== id));
  };

  return (
    <div className="child-profile-manager">
      <div className="section-header">
        <h2><User size={20} /> Child Profiles</h2>
        <span className="profile-count">{children.length}/3 profiles</span>
      </div>

      <div className="profiles-grid">
        {children.map((child) => (
          <div key={child.id} className="profile-card">
            <div className="profile-avatar">{child.avatar}</div>
            <div className="profile-info">
              <h4>{child.name}</h4>
              <p>Age {child.age}</p>
            </div>
            <button 
              className="delete-btn"
              onClick={() => removeChild(child.id)}
              title="Remove profile"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}

        {children.length < 3 && (
          <div className="add-profile-card" onClick={() => setShowAddForm(true)}>
            <Plus size={24} />
            <span>Add Child</span>
          </div>
        )}
      </div>

      {showAddForm && (
        <div className="add-profile-form">
          <h4>Add New Child</h4>
          <div className="form-group">
            <input
              type="text"
              placeholder="Child's name"
              value={newChild.name}
              onChange={(e) => setNewChild({...newChild, name: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Age:</label>
            <select 
              value={newChild.age}
              onChange={(e) => setNewChild({...newChild, age: parseInt(e.target.value)})}
            >
              {[3,4,5,6,7,8,9,10,11,12].map(age => (
                <option key={age} value={age}>{age} years</option>
              ))}
            </select>
          </div>
          <div className="form-actions">
            <button onClick={addChild}>Add Child</button>
            <button onClick={() => setShowAddForm(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChildProfileManager;
