import React, { useState, useEffect } from 'react';
import { questionsAPI, progressAPI } from '../../services/api';
import './ProgressView.css';

const ProgressView = () => {
  const [questions, setQuestions] = useState([]);
  const [userProgress, setUserProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    calculateStats();
  }, [questions, userProgress]);

  const fetchData = async () => {
    try {
      const [questionsResponse, progressResponse] = await Promise.all([
        questionsAPI.getAll(),
        progressAPI.getAll()
      ]);

      setQuestions(questionsResponse.data);
      
      const progressMap = {};
      progressResponse.data.forEach(progress => {
        progressMap[progress.questionId] = progress;
      });
      setUserProgress(progressMap);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const calculateStats = () => {
    if (questions.length === 0) return;

    const completedQuestions = questions.filter(q => userProgress[q._id]?.isCompleted);
    
    // Overall stats
    const overallStats = {
      total: questions.length,
      completed: completedQuestions.length,
      percentage: Math.round((completedQuestions.length / questions.length) * 100)
    };

    // Section wise stats
    const sectionStats = {};
    const sections = ['Foundation', 'LeetCode'];
    
    sections.forEach(section => {
      const sectionQuestions = questions.filter(q => q.section === section);
      const sectionCompleted = sectionQuestions.filter(q => userProgress[q._id]?.isCompleted);
      
      sectionStats[section] = {
        total: sectionQuestions.length,
        completed: sectionCompleted.length,
        percentage: sectionQuestions.length > 0 ? 
          Math.round((sectionCompleted.length / sectionQuestions.length) * 100) : 0
      };
    });

    // Topic wise stats
    const topicStats = {};
    const topics = [...new Set(questions.map(q => q.topic))];
    
    topics.forEach(topic => {
      const topicQuestions = questions.filter(q => q.topic === topic);
      const topicCompleted = topicQuestions.filter(q => userProgress[q._id]?.isCompleted);
      
      topicStats[topic] = {
        total: topicQuestions.length,
        completed: topicCompleted.length,
        percentage: topicQuestions.length > 0 ? 
          Math.round((topicCompleted.length / topicQuestions.length) * 100) : 0
      };
    });

    // Difficulty wise stats
    const difficultyStats = {};
    const difficulties = ['Easy', 'Medium', 'Hard'];
    
    difficulties.forEach(difficulty => {
      const difficultyQuestions = questions.filter(q => q.difficulty === difficulty);
      const difficultyCompleted = difficultyQuestions.filter(q => userProgress[q._id]?.isCompleted);
      
      difficultyStats[difficulty] = {
        total: difficultyQuestions.length,
        completed: difficultyCompleted.length,
        percentage: difficultyQuestions.length > 0 ? 
          Math.round((difficultyCompleted.length / difficultyQuestions.length) * 100) : 0
      };
    });

    // Recent activity
    const recentActivity = completedQuestions
      .map(q => ({
        ...q,
        completedAt: userProgress[q._id]?.updatedAt || userProgress[q._id]?.createdAt
      }))
      .filter(q => q.completedAt)
      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
      .slice(0, 10);

    setStats({
      overall: overallStats,
      sections: sectionStats,
      topics: topicStats,
      difficulties: difficultyStats,
      recentActivity
    });
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return '#48bb78';
    if (percentage >= 60) return '#ed8936';
    if (percentage >= 40) return '#ecc94b';
    return '#e53e3e';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="progress-loading">
        <div className="loading-spinner"></div>
        <p>Loading progress data...</p>
      </div>
    );
  }

  return (
    <div className="progress-view">
      <div className="progress-header">
        <h1>Your Progress</h1>
        <p>Track your DSA learning journey</p>
      </div>

      {/* Overall Progress */}
      <div className="progress-section">
        <div className="overall-progress">
          <div className="progress-card main-progress">
            <h2>Overall Progress</h2>
            <div className="progress-circle-container">
              <div className="progress-circle">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    stroke="#e2e8f0"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    stroke={getProgressColor(stats.overall?.percentage || 0)}
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${(stats.overall?.percentage || 0) * 3.14} 314`}
                    strokeDashoffset="78.5"
                    transform="rotate(-90 60 60)"
                  />
                </svg>
                <div className="progress-text">
                  <div className="percentage">{stats.overall?.percentage || 0}%</div>
                  <div className="fraction">
                    {stats.overall?.completed || 0} / {stats.overall?.total || 0}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Progress */}
      <div className="progress-section">
        <h2>Progress by Section</h2>
        <div className="progress-grid">
          {Object.entries(stats.sections || {}).map(([section, data]) => (
            <div key={section} className="progress-card">
              <h3>{section}</h3>
              <div className="progress-bar-container">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${data.percentage}%`,
                      backgroundColor: getProgressColor(data.percentage)
                    }}
                  ></div>
                </div>
                <div className="progress-stats">
                  <span className="percentage">{data.percentage}%</span>
                  <span className="fraction">{data.completed} / {data.total}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Difficulty Progress */}
      <div className="progress-section">
        <h2>Progress by Difficulty</h2>
        <div className="progress-grid">
          {Object.entries(stats.difficulties || {}).map(([difficulty, data]) => (
            <div key={difficulty} className="progress-card">
              <h3 className={`difficulty-${difficulty.toLowerCase()}`}>{difficulty}</h3>
              <div className="progress-bar-container">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${data.percentage}%`,
                      backgroundColor: getProgressColor(data.percentage)
                    }}
                  ></div>
                </div>
                <div className="progress-stats">
                  <span className="percentage">{data.percentage}%</span>
                  <span className="fraction">{data.completed} / {data.total}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Topic Progress */}
      <div className="progress-section">
        <h2>Progress by Topic</h2>
        <div className="topics-grid">
          {Object.entries(stats.topics || {}).map(([topic, data]) => (
            <div key={topic} className="topic-card">
              <div className="topic-header">
                <h4>{topic}</h4>
                <span className="topic-percentage">{data.percentage}%</span>
              </div>
              <div className="topic-progress-bar">
                <div
                  className="topic-progress-fill"
                  style={{
                    width: `${data.percentage}%`,
                    backgroundColor: getProgressColor(data.percentage)
                  }}
                ></div>
              </div>
              <div className="topic-stats">
                {data.completed} of {data.total} completed
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="progress-section">
        <h2>Recent Activity</h2>
        <div className="recent-activity">
          {stats.recentActivity && stats.recentActivity.length > 0 ? (
            <div className="activity-list">
              {stats.recentActivity.map((question) => (
                <div key={question._id} className="activity-item">
                  <div className="activity-icon">✅</div>
                  <div className="activity-content">
                    <h4>{question.title}</h4>
                    <div className="activity-meta">
                      <span className="activity-topic">{question.topic}</span>
                      <span className={`activity-difficulty difficulty-${question.difficulty.toLowerCase()}`}>
                        {question.difficulty}
                      </span>
                      <span className="activity-time">
                        {formatDate(question.completedAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-activity">
              <p>No completed questions yet. Start solving problems to see your progress!</p>
            </div>
          )}
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="progress-section">
        <h2>Achievements</h2>
        <div className="achievements-grid">
          <div className={`achievement-badge ${stats.overall?.completed >= 1 ? 'earned' : ''}`}>
            <div className="badge-icon">🎯</div>
            <div className="badge-title">First Solve</div>
            <div className="badge-description">Complete your first problem</div>
          </div>
          
          <div className={`achievement-badge ${stats.overall?.completed >= 10 ? 'earned' : ''}`}>
            <div className="badge-icon">🚀</div>
            <div className="badge-title">Getting Started</div>
            <div className="badge-description">Complete 10 problems</div>
          </div>
          
          <div className={`achievement-badge ${stats.overall?.completed >= 50 ? 'earned' : ''}`}>
            <div className="badge-icon">💪</div>
            <div className="badge-title">Dedicated Learner</div>
            <div className="badge-description">Complete 50 problems</div>
          </div>
          
          <div className={`achievement-badge ${stats.overall?.completed >= 100 ? 'earned' : ''}`}>
            <div className="badge-icon">🏆</div>
            <div className="badge-title">Problem Solver</div>
            <div className="badge-description">Complete 100 problems</div>
          </div>
          
          <div className={`achievement-badge ${stats.overall?.percentage >= 50 ? 'earned' : ''}`}>
            <div className="badge-icon">⭐</div>
            <div className="badge-title">Halfway Hero</div>
            <div className="badge-description">Complete 50% of all problems</div>
          </div>
          
          <div className={`achievement-badge ${stats.overall?.percentage >= 100 ? 'earned' : ''}`}>
            <div className="badge-icon">👑</div>
            <div className="badge-title">Master</div>
            <div className="badge-description">Complete all problems</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressView;
