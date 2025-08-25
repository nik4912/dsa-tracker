import React, { useState, useEffect } from 'react';
import { questionsAPI, progressAPI, topicsAPI } from '../../services/api';
import './QuestionsList.css';

const QuestionsList = () => {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [userProgress, setUserProgress] = useState({});
  const [topics, setTopics] = useState([]);
  const [activeTab, setActiveTab] = useState('Foundation'); // Section tabs
  const [selectedTopic, setSelectedTopic] = useState(null); // Selected topic
  const [viewMode, setViewMode] = useState('topics'); // 'topics' or 'questions'
  const [filters, setFilters] = useState({
    topic: 'all',
    difficulty: 'all',
    section: 'all',
    status: 'all'
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [userNote, setUserNote] = useState('');

  const difficulties = ['Easy', 'Medium', 'Hard'];

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [questions, filters, searchTerm, activeTab]);

  const fetchInitialData = async () => {
    try {
      console.log('🔍 Fetching initial data...');
      
      // Fetch questions first
      console.log('📥 Fetching questions...');
      const questionsRes = await questionsAPI.getAll();
      console.log('📊 Questions received:', questionsRes.data.length);
      console.log('📝 Sample questions:', questionsRes.data.slice(0, 3));
      setQuestions(questionsRes.data);

      // Fetch progress (may fail if not authenticated)
      try {
        console.log('📥 Fetching progress...');
        const progressRes = await progressAPI.getAll();
        console.log('📈 Progress received:', progressRes.data.length);
        
        // Process progress data
        const progressMap = {};
        progressRes.data.forEach(progress => {
          progressMap[progress.questionId] = progress;
        });
        setUserProgress(progressMap);
      } catch (progressError) {
        console.log('⚠️ Progress fetch failed (using empty progress):', progressError.message);
        setUserProgress({});
      }

      // Fetch topics (may fail if not authenticated)
      try {
        console.log('📥 Fetching topics...');
        const topicsRes = await topicsAPI.getAll();
        console.log('🏷️ Topics received:', topicsRes.data.length);
        setTopics(topicsRes.data);
      } catch (topicsError) {
        console.log('⚠️ Topics fetch failed (using empty topics):', topicsError.message);
        setTopics([]);
      }

      setLoading(false);
    } catch (error) {
      console.error('❌ Error fetching data:', error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    console.log('🔍 Applying filters...', {
      totalQuestions: questions.length,
      activeTab,
      filters,
      searchTerm
    });
    
    let filtered = questions.filter(question => {
      // Filter by active tab (section)
      const matchesActiveTab = question.section === activeTab;
      const matchesTopic = filters.topic === 'all' || question.topic === filters.topic;
      const matchesDifficulty = filters.difficulty === 'all' || question.difficulty === filters.difficulty;
      const matchesSearch = question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           question.topic.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesStatus = true;
      if (filters.status === 'completed') {
        matchesStatus = userProgress[question._id]?.isCompleted === true;
      } else if (filters.status === 'pending') {
        matchesStatus = !userProgress[question._id]?.isCompleted;
      }

      // Debug individual question filtering
      if (question.questionNumber <= 5) {
        console.log(`Q${question.questionNumber}: ${question.title}`, {
          section: question.section,
          activeTab,
          matchesActiveTab,
          matchesTopic,
          matchesDifficulty,
          matchesSearch,
          matchesStatus
        });
      }

      return matchesActiveTab && matchesTopic && matchesDifficulty && matchesSearch && matchesStatus;
    });

    console.log('📊 Filtered results:', filtered.length);
    setFilteredQuestions(filtered);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      const newFilters = {
        ...prev,
        [filterType]: value
      };
      
      // Reset topic filter when section changes to avoid invalid combinations
      if (filterType === 'section') {
        newFilters.topic = 'all';
      }
      
      return newFilters;
    });
  };

  const handleTabChange = (section) => {
    setActiveTab(section);
    // Reset filters when switching tabs
    setFilters({
      topic: 'all',
      difficulty: 'all',
      section: 'all',
      status: 'all'
    });
    setSearchTerm('');
    // Reset to topics view when switching tabs
    setViewMode('topics');
    setSelectedTopic(null);
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setViewMode('questions');
    // Set the topic filter to show questions for this topic
    setFilters(prev => ({
      ...prev,
      topic: topic.name
    }));
  };

  const handleBackToTopics = () => {
    setViewMode('topics');
    setSelectedTopic(null);
    setFilters(prev => ({
      ...prev,
      topic: 'all'
    }));
    setSearchTerm('');
  };

  const toggleQuestionCompletion = async (questionId) => {
    try {
      const currentProgress = userProgress[questionId];
      const isCompleted = !currentProgress?.isCompleted;

      await progressAPI.updateProgress(questionId, {
        isCompleted,
        notes: currentProgress?.notes || ''
      });

      setUserProgress(prev => ({
        ...prev,
        [questionId]: {
          ...prev[questionId],
          isCompleted,
          questionId
        }
      }));
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  const saveNotes = async (questionId, notes) => {
    try {
      const currentProgress = userProgress[questionId];
      
      await progressAPI.updateProgress(questionId, {
        isCompleted: currentProgress?.isCompleted || false,
        notes
      });

      setUserProgress(prev => ({
        ...prev,
        [questionId]: {
          ...prev[questionId],
          notes,
          questionId
        }
      }));
    } catch (error) {
      console.error('Error saving notes:', error);
    }
  };

  const openNotesModal = (question) => {
    setSelectedQuestion(question);
    setUserNote(userProgress[question._id]?.notes || '');
  };

  const closeNotesModal = () => {
    setSelectedQuestion(null);
    setUserNote('');
  };

  const handleSaveNotes = () => {
    if (selectedQuestion) {
      saveNotes(selectedQuestion._id, userNote);
      closeNotesModal();
    }
  };

  const getDifficultyClass = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'difficulty-easy';
      case 'medium': return 'difficulty-medium';
      case 'hard': return 'difficulty-hard';
      default: return '';
    }
  };

  const getCompletionStats = () => {
    const total = filteredQuestions.length;
    const completed = filteredQuestions.filter(q => userProgress[q._id]?.isCompleted).length;
    return { total, completed, percentage: total > 0 ? Math.round((completed / total) * 100) : 0 };
  };

  const groupLeetCodeQuestions = () => {
    const grouped = {};
    filteredQuestions.forEach(question => {
      if (!grouped[question.topic]) {
        grouped[question.topic] = {
          Easy: [],
          Medium: [],
          Hard: []
        };
      }
      grouped[question.topic][question.difficulty].push(question);
    });
    return grouped;
  };

  const getFoundationTopics = () => {
    console.log('🔍 Generating Foundation topics from questions...');
    
    // Group Foundation questions by topic
    const topicGroups = {};
    questions.forEach(question => {
      if (question.category === 'Foundation' && question.section === 'Foundation') {
        if (!topicGroups[question.topic]) {
          topicGroups[question.topic] = [];
        }
        topicGroups[question.topic].push(question);
      }
    });

    // Convert to topic objects with stats
    const foundationTopics = Object.keys(topicGroups).map(topicName => {
      const topicQuestions = topicGroups[topicName];
      const completedQuestions = topicQuestions.filter(q => userProgress[q._id]?.isCompleted);
      
      return {
        _id: topicName,
        name: topicName,
        sectionName: 'Foundation',
        description: `Master ${topicName} fundamentals with ${topicQuestions.length} questions`,
        color: '#28a745',
        icon: getTopicIcon(topicName),
        total: topicQuestions.length,
        completed: completedQuestions.length,
        percentage: topicQuestions.length > 0 ? Math.round((completedQuestions.length / topicQuestions.length) * 100) : 0
      };
    });

    console.log('📊 Generated Foundation topics:', foundationTopics.length);
    foundationTopics.forEach(topic => {
      console.log(`   ${topic.icon} ${topic.name}: ${topic.total} questions`);
    });

    return foundationTopics.sort((a, b) => a.name.localeCompare(b.name));
  };

  const getTopicIcon = (topicName) => {
    const icons = {
      'Sliding Window': '🔄',
      'Two Pointer': '👉',
      'Prefix Sum': '➕',
      'Greedy': '🎯',
      'Backtracking': '🔙',
      'Bit Manipulation': '🔢',
      'Hashing': '#️⃣',
      'Heap / Priority Queue': '🏔️',
      'Arrays': '📊',
      '2D Arrays': '📋',
      'Strings': '📝',
      'Recursion': '🔁'
    };
    return icons[topicName] || '🧩';
  };

  const getLeetCodeTopicStats = (topicName) => {
    const topicQuestions = questions.filter(q => q.topic === topicName && q.section === activeTab);
    const stats = {
      Easy: { total: 0, completed: 0 },
      Medium: { total: 0, completed: 0 },
      Hard: { total: 0, completed: 0 }
    };
    
    topicQuestions.forEach(question => {
      const difficulty = question.difficulty;
      stats[difficulty].total++;
      if (userProgress[question._id]?.isCompleted) {
        stats[difficulty].completed++;
      }
    });
    
    return stats;
  };

  if (loading) {
    return (
      <div className="questions-loading">
        <div className="loading-spinner"></div>
        <p>Loading questions...</p>
      </div>
    );
  }

  const stats = getCompletionStats();

  return (
    <div className="questions-list">
      <div className="questions-header">
        <div className="header-content">
          {viewMode === 'topics' ? (
            <h1>DSA Questions</h1>
          ) : (
            <div className="breadcrumb">
              <button onClick={handleBackToTopics} className="back-button">
                ← Back to Topics
              </button>
              <h1>{selectedTopic?.name || 'Questions'}</h1>
            </div>
          )}
        </div>
        <div className="stats-summary">
          <div className="stat-item">
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.percentage}%</span>
            <span className="stat-label">Progress</span>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="section-tabs">
        <button
          className={`tab-button ${activeTab === 'Foundation' ? 'active' : ''}`}
          onClick={() => handleTabChange('Foundation')}
        >
          📚 Foundation
        </button>
        <button
          className={`tab-button ${activeTab === 'LeetCode' ? 'active' : ''}`}
          onClick={() => handleTabChange('LeetCode')}
        >
          💻 LeetCode
        </button>
      </div>

      {/* Show filters only when viewing questions */}
      {viewMode === 'questions' && (
        <div className="questions-filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="filter-controls">
            <select
              value={filters.difficulty}
              onChange={(e) => handleFilterChange('difficulty', e.target.value)}
              className="filter-select"
            >
              <option value="all">All Difficulties</option>
              {difficulties.map(difficulty => (
                <option key={difficulty} value={difficulty}>{difficulty}</option>
              ))}
            </select>

            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      {viewMode === 'topics' ? (
        // Topic Cards View
        <div className="topics-container">
          {activeTab === 'Foundation' ? (
            // Foundation Topic Cards
            <div className="foundation-topics-grid">
              {questions.length > 0 ? (
                getFoundationTopics().map(topic => (
                  <div
                    key={topic._id}
                    className="foundation-topic-card"
                    onClick={() => setSelectedTopic(topic.name)}
                  >
                    <div className="topic-card-header">
                      <span className="topic-icon">{topic.icon}</span>
                      <h3>{topic.name}</h3>
                    </div>
                    <p className="topic-description">{topic.description}</p>
                    <div className="topic-stats">
                      <div className="stat">
                        <span className="stat-number">{topic.completed}</span>
                        <span className="stat-text">/ {topic.total} completed</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{width: `${topic.percentage}%`}}
                        ></div>
                      </div>
                      <span className="progress-percent">{topic.percentage}%</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="loading-message">
                  <p>📊 Loading Foundation topics...</p>
                  <p>Questions: {questions.length}, Topics: {topics.length}</p>
                </div>
              )}
            </div>
          ) : (
            // LeetCode Topic Cards
            <div className="leetcode-topics-grid">
              {topics
                .filter(topic => topic.sectionName === activeTab)
                .map(topic => {
                  const stats = getLeetCodeTopicStats(topic.name);
                  const totalQuestions = stats.Easy.total + stats.Medium.total + stats.Hard.total;
                  const completedQuestions = stats.Easy.completed + stats.Medium.completed + stats.Hard.completed;
                  const overallProgress = totalQuestions > 0 ? Math.round((completedQuestions / totalQuestions) * 100) : 0;
                  
                  return (
                    <div
                      key={topic._id}
                      className="leetcode-topic-card"
                      onClick={() => handleTopicSelect(topic)}
                    >
                      <div className="leetcode-topic-header">
                        <h3>{topic.name}</h3>
                        <span className="topic-progress">{overallProgress}%</span>
                      </div>
                      <p className="topic-description">{topic.description}</p>
                      <div className="difficulty-stats">
                        <div className="difficulty-stat easy">
                          <span className="difficulty-label">Easy</span>
                          <span className="difficulty-count">{stats.Easy.completed}/{stats.Easy.total}</span>
                        </div>
                        <div className="difficulty-stat medium">
                          <span className="difficulty-label">Medium</span>
                          <span className="difficulty-count">{stats.Medium.completed}/{stats.Medium.total}</span>
                        </div>
                        <div className="difficulty-stat hard">
                          <span className="difficulty-label">Hard</span>
                          <span className="difficulty-count">{stats.Hard.completed}/{stats.Hard.total}</span>
                        </div>
                      </div>
                      <div className="total-questions">
                        {totalQuestions} questions total
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      ) : (
        // Questions List View
        <div className="questions-view">
          {activeTab === 'Foundation' ? (
            // Foundation Questions - Simple Grid Layout
            <div className="questions-grid">
              {filteredQuestions.map((question, index) => {
                const progress = userProgress[question._id];
                const isCompleted = progress?.isCompleted || false;
                const hasNotes = progress?.notes && progress.notes.trim() !== '';

                return (
                  <div key={question._id} className={`question-card ${isCompleted ? 'completed' : ''}`}>
                    <div className="question-header">
                      <div className="question-number">#{index + 1}</div>
                      <div className="question-actions">
                        <button
                          onClick={() => openNotesModal(question)}
                          className={`notes-btn ${hasNotes ? 'has-notes' : ''}`}
                          title={hasNotes ? 'View/Edit Notes' : 'Add Notes'}
                        >
                          📝
                        </button>
                        <label className="checkbox-wrapper">
                          <input
                            type="checkbox"
                            checked={isCompleted}
                            onChange={() => toggleQuestionCompletion(question._id)}
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                    </div>

                    <div className="question-content">
                      <h3 className="question-title">{question.title}</h3>
                      
                      <div className="question-meta">
                        <span className="question-section">{question.section}</span>
                        <span className="question-topic">{question.topic}</span>
                        <span className={`question-difficulty ${getDifficultyClass(question.difficulty)}`}>
                          {question.difficulty}
                        </span>
                      </div>

                      {question.description && (
                        <p className="question-description">{question.description}</p>
                      )}

                      {question.link && (
                        <a
                          href={question.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="question-link"
                        >
                          View Problem →
                        </a>
                      )}
                    </div>

                    {hasNotes && (
                      <div className="question-notes-preview">
                        <strong>Notes:</strong> {progress.notes.substring(0, 100)}
                        {progress.notes.length > 100 && '...'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            // LeetCode Questions - Enhanced Layout with Bold Headings
            <div className="leetcode-questions-list">
              {filteredQuestions.map((question, index) => {
                const progress = userProgress[question._id];
                const isCompleted = progress?.isCompleted || false;
                const hasNotes = progress?.notes && progress.notes.trim() !== '';

                return (
                  <div key={question._id} className={`leetcode-question-item ${isCompleted ? 'completed' : ''}`}>
                    <div className="leetcode-question-header">
                      <div className="leetcode-question-number">
                        {question.originalLeetcodeNumber && (
                          <span className="leetcode-badge">#{question.originalLeetcodeNumber}</span>
                        )}
                      </div>
                      <div className="question-actions">
                        <button
                          onClick={() => openNotesModal(question)}
                          className={`notes-btn ${hasNotes ? 'has-notes' : ''}`}
                          title={hasNotes ? 'View/Edit Notes' : 'Add Notes'}
                        >
                          📝
                        </button>
                        <label className="checkbox-wrapper">
                          <input
                            type="checkbox"
                            checked={isCompleted}
                            onChange={() => toggleQuestionCompletion(question._id)}
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                    </div>

                    <div className="leetcode-question-content">
                      <h3 className="leetcode-question-title">
                        <strong>{question.title}</strong>
                      </h3>
                      
                      <div className="question-meta">
                        <span className={`question-difficulty ${getDifficultyClass(question.difficulty)}`}>
                          {question.difficulty}
                        </span>
                        <span className="question-topic">{question.topic}</span>
                      </div>

                      {question.description && (
                        <p className="question-description">{question.description}</p>
                      )}

                      {question.link && (
                        <a
                          href={question.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="leetcode-question-link"
                        >
                          Solve on LeetCode →
                        </a>
                      )}
                    </div>

                    {hasNotes && (
                      <div className="question-notes-preview">
                        <strong>Notes:</strong> {progress.notes.substring(0, 100)}
                        {progress.notes.length > 100 && '...'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {filteredQuestions.length === 0 && (
        <div className="no-questions">
          <p>No questions match your current filters.</p>
        </div>
      )}

      {/* Notes Modal */}
      {selectedQuestion && (
        <div className="modal-overlay" onClick={closeNotesModal}>
          <div className="notes-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Notes for: {selectedQuestion.title}</h3>
              <button onClick={closeNotesModal} className="close-btn">×</button>
            </div>
            <div className="modal-body">
              <textarea
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
                placeholder="Add your notes, approach, complexity analysis..."
                className="notes-textarea"
                rows="8"
              />
            </div>
            <div className="modal-footer">
              <button onClick={closeNotesModal} className="cancel-btn">Cancel</button>
              <button onClick={handleSaveNotes} className="save-btn">Save Notes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionsList;
