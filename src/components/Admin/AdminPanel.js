import React, { useState, useEffect } from 'react';
import { sectionsAPI, topicsAPI, questionsAPI } from '../../services/api';
import './Admin.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('sections');
  const [sections, setSections] = useState([]);
  const [topics, setTopics] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'create' or 'edit'
  const [currentItem, setCurrentItem] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      // Always fetch sections for dropdowns in other forms
      const sectionsRes = await sectionsAPI.getAll();
      setSections(sectionsRes.data);
      
      switch (activeTab) {
        case 'sections':
          // Sections already fetched above
          break;
        case 'topics':
          const topicsRes = await topicsAPI.getAll();
          setTopics(topicsRes.data);
          break;
        case 'questions':
          const questionsRes = await questionsAPI.getAll();
          setQuestions(questionsRes.data);
          // Also fetch topics for question forms
          const topicsForQuestionsRes = await topicsAPI.getAll();
          setTopics(topicsForQuestionsRes.data);
          break;
        default:
          break;
      }
    } catch (err) {
      setError(`Failed to fetch ${activeTab}`);
      console.error(`Fetch ${activeTab} error:`, err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setModalType('create');
    setCurrentItem(null);
    setFormData(getDefaultFormData());
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setModalType('edit');
    setCurrentItem(item);
    setFormData(item);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      switch (activeTab) {
        case 'sections':
          await sectionsAPI.delete(id);
          setSections(sections.filter(s => s._id !== id));
          break;
        case 'topics':
          await topicsAPI.delete(id);
          setTopics(topics.filter(t => t._id !== id));
          break;
        case 'questions':
          await questionsAPI.delete(id);
          setQuestions(questions.filter(q => q._id !== id));
          break;
        default:
          break;
      }
      setSuccess('Item deleted successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to delete item');
      setTimeout(() => setError(''), 3000);
      console.error('Delete error:', err);
    }
  };

  const handleSave = async () => {
    try {
      let response;
      switch (activeTab) {
        case 'sections':
          if (modalType === 'create') {
            response = await sectionsAPI.create(formData);
            setSections([...sections, response.data.section]);
          } else {
            response = await sectionsAPI.update(currentItem._id, formData);
            setSections(sections.map(s => s._id === currentItem._id ? response.data.section : s));
          }
          break;
        case 'topics':
          if (modalType === 'create') {
            response = await topicsAPI.create(formData);
            setTopics([...topics, response.data.topic]);
          } else {
            response = await topicsAPI.update(currentItem._id, formData);
            setTopics(topics.map(t => t._id === currentItem._id ? response.data.topic : t));
          }
          break;
        case 'questions':
          if (modalType === 'create') {
            response = await questionsAPI.create(formData);
            setQuestions([...questions, response.data.question]);
          } else {
            response = await questionsAPI.update(currentItem._id, formData);
            setQuestions(questions.map(q => q._id === currentItem._id ? response.data.question : q));
          }
          break;
        default:
          break;
      }
      
      setShowModal(false);
      setSuccess(`${activeTab.slice(0, -1)} ${modalType}d successfully`);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(`Failed to ${modalType} ${activeTab.slice(0, -1)}`);
      setTimeout(() => setError(''), 3000);
      console.error('Save error:', err);
    }
  };

  const getDefaultFormData = () => {
    switch (activeTab) {
      case 'sections':
        return {
          name: '',
          description: '',
          color: '#007bff',
          icon: '📚',
          order: 0
        };
      case 'topics':
        return {
          name: '',
          description: '',
          sectionName: sections.length > 0 ? sections[0].name : '',
          color: '#28a745',
          icon: '🔥',
          difficulty: 'Beginner',
          order: 0,
          estimatedTime: '1-2 weeks',
          prerequisites: []
        };
      case 'questions':
        return {
          title: '',
          description: '',
          category: 'Foundation',
          topic: topics.length > 0 ? topics[0].name : '',
          difficulty: 'Easy',
          section: sections.length > 0 ? sections[0].name : '',
          questionNumber: 1,
          leetcodeNumber: null,
          link: ''
        };
      default:
        return {};
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: value
      };
      
      // Reset topic when section changes in questions form
      if (field === 'section' && activeTab === 'questions') {
        newData.topic = '';
      }
      
      return newData;
    });
  };

  const addPrerequisite = () => {
    setFormData(prev => ({
      ...prev,
      prerequisites: [...(prev.prerequisites || []), '']
    }));
  };

  const updatePrerequisite = (index, value) => {
    setFormData(prev => ({
      ...prev,
      prerequisites: prev.prerequisites.map((prereq, i) => i === index ? value : prereq)
    }));
  };

  const removePrerequisite = (index) => {
    setFormData(prev => ({
      ...prev,
      prerequisites: prev.prerequisites.filter((_, i) => i !== index)
    }));
  };

  const renderItems = () => {
    let items = [];
    switch (activeTab) {
      case 'sections':
        items = sections;
        break;
      case 'topics':
        items = topics;
        break;
      case 'questions':
        items = questions;
        break;
      default:
        items = [];
    }

    if (items.length === 0) {
      return <div className="no-items">No {activeTab} found. Create one to get started!</div>;
    }

    return (
      <div className="items-grid">
        {items.map(item => (
          <div key={item._id} className="item-card">
            <div className="item-header">
              <h3 className="item-title">
                <span>{item.icon || '📄'}</span>
                {item.title || item.name}
              </h3>
              <div className="item-actions">
                <button 
                  className="action-btn edit-btn"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </button>
                <button 
                  className="action-btn delete-btn"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              </div>
            </div>
            
            {item.description && (
              <div className="item-description">{item.description}</div>
            )}
            
            <div className="item-meta">
              {activeTab === 'topics' && (
                <>
                  <span className="meta-badge meta-section">{item.sectionName}</span>
                  <span className="meta-badge meta-difficulty">{item.difficulty}</span>
                  {item.questionCount !== undefined && (
                    <span className="meta-badge meta-count">{item.questionCount} questions</span>
                  )}
                </>
              )}
              {activeTab === 'sections' && (
                <>
                  {item.topicCount !== undefined && (
                    <span className="meta-badge meta-count">{item.topicCount} topics</span>
                  )}
                  {item.questionCount !== undefined && (
                    <span className="meta-badge meta-count">{item.questionCount} questions</span>
                  )}
                </>
              )}
              {activeTab === 'questions' && (
                <>
                  <span className="meta-badge meta-section">{item.section}</span>
                  <span className="meta-badge">{item.topic}</span>
                  <span className={`meta-badge difficulty-${item.difficulty?.toLowerCase()}`}>
                    {item.difficulty}
                  </span>
                </>
              )}
            </div>

            {activeTab === 'topics' && item.estimatedTime && (
              <div className="item-stats">
                <div className="stats-row">
                  <span>Estimated Time:</span>
                  <span>{item.estimatedTime}</span>
                </div>
              </div>
            )}
            
            {activeTab === 'questions' && (
              <div className="item-stats">
                <div className="stats-row">
                  <span>Question #:</span>
                  <span>{item.questionNumber}</span>
                </div>
                {item.leetcodeNumber && (
                  <div className="stats-row">
                    <span>LeetCode #:</span>
                    <span>{item.leetcodeNumber}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="modal-overlay" onClick={() => setShowModal(false)}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3>{modalType === 'create' ? 'Create' : 'Edit'} {activeTab.slice(0, -1)}</h3>
            <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
          </div>
          
          <div className="modal-body">
            {activeTab === 'sections' && (
              <>
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    value={formData.name || ''}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter section name"
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Enter section description"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Color</label>
                    <input
                      type="color"
                      className="color-input"
                      value={formData.color || '#007bff'}
                      onChange={(e) => handleInputChange('color', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Icon</label>
                    <input
                      type="text"
                      value={formData.icon || ''}
                      onChange={(e) => handleInputChange('icon', e.target.value)}
                      placeholder="Enter emoji or icon"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Order</label>
                  <input
                    type="number"
                    value={formData.order || 0}
                    onChange={(e) => handleInputChange('order', parseInt(e.target.value))}
                  />
                </div>
              </>
            )}

            {activeTab === 'topics' && (
              <>
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    value={formData.name || ''}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter topic name"
                  />
                </div>
                <div className="form-group">
                  <label>Section *</label>
                  <select
                    value={formData.sectionName || ''}
                    onChange={(e) => handleInputChange('sectionName', e.target.value)}
                  >
                    <option value="">Select a section</option>
                    {sections.map(section => (
                      <option key={section._id} value={section.name}>
                        {section.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Enter topic description"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Difficulty</label>
                    <select
                      value={formData.difficulty || 'Beginner'}
                      onChange={(e) => handleInputChange('difficulty', e.target.value)}
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Estimated Time</label>
                    <input
                      type="text"
                      value={formData.estimatedTime || ''}
                      onChange={(e) => handleInputChange('estimatedTime', e.target.value)}
                      placeholder="e.g., 1-2 weeks"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Color</label>
                    <input
                      type="color"
                      className="color-input"
                      value={formData.color || '#28a745'}
                      onChange={(e) => handleInputChange('color', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Icon</label>
                    <input
                      type="text"
                      value={formData.icon || ''}
                      onChange={(e) => handleInputChange('icon', e.target.value)}
                      placeholder="Enter emoji or icon"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Prerequisites</label>
                  <div className="prerequisites-input">
                    {(formData.prerequisites || []).map((prereq, index) => (
                      <div key={index} className="prerequisite-item">
                        <input
                          type="text"
                          value={prereq}
                          onChange={(e) => updatePrerequisite(index, e.target.value)}
                          placeholder="Enter prerequisite"
                        />
                        <button
                          type="button"
                          className="remove-prerequisite"
                          onClick={() => removePrerequisite(index)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      className="add-prerequisite"
                      onClick={addPrerequisite}
                    >
                      Add Prerequisite
                    </button>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'questions' && (
              <>
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    value={formData.title || ''}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Enter question title"
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Enter question description"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Section *</label>
                    <select
                      value={formData.section || ''}
                      onChange={(e) => handleInputChange('section', e.target.value)}
                    >
                      <option value="">Select a section</option>
                      {sections.map(section => (
                        <option key={section._id} value={section.name}>
                          {section.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Topic *</label>
                    <select
                      value={formData.topic || ''}
                      onChange={(e) => handleInputChange('topic', e.target.value)}
                    >
                      <option value="">Select a topic</option>
                      {topics.filter(t => t.sectionName === formData.section).map(topic => (
                        <option key={topic._id} value={topic.name}>
                          {topic.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Difficulty</label>
                    <select
                      value={formData.difficulty || 'Easy'}
                      onChange={(e) => handleInputChange('difficulty', e.target.value)}
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Question Number *</label>
                    <input
                      type="number"
                      value={formData.questionNumber || ''}
                      onChange={(e) => handleInputChange('questionNumber', parseInt(e.target.value))}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>LeetCode Number</label>
                    <input
                      type="number"
                      value={formData.leetcodeNumber || ''}
                      onChange={(e) => handleInputChange('leetcodeNumber', e.target.value ? parseInt(e.target.value) : null)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Link</label>
                    <input
                      type="url"
                      value={formData.link || ''}
                      onChange={(e) => handleInputChange('link', e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                </div>
              </>
            )}
          </div>
          
          <div className="modal-footer">
            <button className="cancel-btn" onClick={() => setShowModal(false)}>
              Cancel
            </button>
            <button className="save-btn" onClick={handleSave}>
              {modalType === 'create' ? 'Create' : 'Update'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <button className="create-button" onClick={handleCreate}>
          Create {activeTab.slice(0, -1)}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="admin-tabs">
        <button 
          className={`admin-tab ${activeTab === 'sections' ? 'active' : ''}`}
          onClick={() => setActiveTab('sections')}
        >
          Sections
        </button>
        <button 
          className={`admin-tab ${activeTab === 'topics' ? 'active' : ''}`}
          onClick={() => setActiveTab('topics')}
        >
          Topics
        </button>
        <button 
          className={`admin-tab ${activeTab === 'questions' ? 'active' : ''}`}
          onClick={() => setActiveTab('questions')}
        >
          Questions
        </button>
      </div>

      <div className="admin-content">
        {loading ? (
          <div className="loading-spinner">
            <div>Loading {activeTab}...</div>
          </div>
        ) : (
          renderItems()
        )}
      </div>

      {renderModal()}
    </div>
  );
};

export default AdminPanel;
