import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { progressAPI } from '../../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await progressAPI.getStats();
      setStats(response.data);
    } catch (err) {
      setError('Failed to load dashboard statistics');
      console.error('Dashboard stats error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-loading">
          <div className="loading-spinner"></div>
          <p>Loading your progress...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-error">
          <h2>Error Loading Dashboard</h2>
          <p>{error}</p>
          <button onClick={fetchDashboardStats} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const topics = [
    { id: '1D_ARRAY', name: '1D Arrays', icon: '📊' },
    { id: '2D_ARRAY', name: '2D Arrays', icon: '📈' },
    { id: 'STRING', name: 'Strings', icon: '📝' },
    { id: 'RECURSION', name: 'Recursion', icon: '🔄' },
    { id: 'LINKED_LIST', name: 'Linked Lists', icon: '🔗' },
    { id: 'STACK_QUEUE', name: 'Stack & Queue', icon: '📚' },
    { id: 'TREE', name: 'Trees', icon: '🌳' }
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user?.profile?.firstName || user?.username}! 👋</h1>
          <p>Continue your DSA journey and track your progress</p>
        </div>
        
        {stats && (
          <div className="stats-overview">
            <div className="stat-card">
              <div className="stat-number">{stats.overview?.completedCount || 0}</div>
              <div className="stat-label">Problems Solved</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.overview?.totalQuestions || 0}</div>
              <div className="stat-label">Total Problems</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.overview?.percentage || 0}%</div>
              <div className="stat-label">Progress</div>
            </div>
          </div>
        )}
      </div>

      <div className="dashboard-content">
        <div className="section">
          <div className="section-header">
            <h2>📚 Foundation Topics</h2>
            <p>Master the fundamentals with these core topics</p>
          </div>
          
          <div className="topics-grid">
            {topics.map(topic => {
              const topicStats = stats?.topicProgress?.find(t => t.topic === topic.id);
              const completed = topicStats?.completed || 0;
              const total = topicStats?.total || 0;
              const percentage = topicStats?.percentage || 0;

              return (
                <Link 
                  key={topic.id} 
                  to={`/questions/foundation/${topic.id}`}
                  className="topic-card"
                >
                  <div className="topic-icon">{topic.icon}</div>
                  <div className="topic-info">
                    <h3>{topic.name}</h3>
                    <p>{completed}/{total} solved</p>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{percentage}%</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="section">
          <div className="section-header">
            <h2>🚀 LeetCode Problems</h2>
            <p>Challenge yourself with curated LeetCode problems</p>
          </div>
          
          <div className="leetcode-categories">
            <Link to="/questions/leetcode" className="category-card easy">
              <div className="category-header">
                <span className="badge badge-easy">Easy</span>
                <span className="category-count">
                  {stats?.difficultyProgress?.find(d => d._id === 'EASY')?.completed || 0} solved
                </span>
              </div>
              <h3>Easy Problems</h3>
              <p>Build confidence with fundamental problems</p>
            </Link>

            <Link to="/questions/leetcode" className="category-card medium">
              <div className="category-header">
                <span className="badge badge-medium">Medium</span>
                <span className="category-count">
                  {stats?.difficultyProgress?.find(d => d._id === 'MEDIUM')?.completed || 0} solved
                </span>
              </div>
              <h3>Medium Problems</h3>
              <p>Challenge your problem-solving skills</p>
            </Link>

            <Link to="/questions/leetcode" className="category-card hard">
              <div className="category-header">
                <span className="badge badge-hard">Hard</span>
                <span className="category-count">
                  {stats?.difficultyProgress?.find(d => d._id === 'HARD')?.completed || 0} solved
                </span>
              </div>
              <h3>Hard Problems</h3>
              <p>Master advanced algorithms and data structures</p>
            </Link>
          </div>
        </div>

        {stats?.recentActivity && stats.recentActivity.length > 0 && (
          <div className="section">
            <div className="section-header">
              <h2>📈 Recent Activity</h2>
              <Link to="/progress" className="view-all-link">View All</Link>
            </div>
            
            <div className="recent-activity">
              {stats.recentActivity.slice(0, 5).map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-icon">
                    {activity.completed ? '✅' : '🔄'}
                  </div>
                  <div className="activity-info">
                    <h4>{activity.questionId?.title}</h4>
                    <p>
                      {activity.questionId?.topic} • 
                      <span className={`badge badge-${activity.questionId?.difficulty?.toLowerCase()}`}>
                        {activity.questionId?.difficulty}
                      </span>
                    </p>
                  </div>
                  <div className="activity-time">
                    {new Date(activity.lastAttempted).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
