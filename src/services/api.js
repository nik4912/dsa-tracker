import axios from 'axios';

// Set base URL for API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
axios.defaults.baseURL = API_BASE_URL;

// Questions API
export const questionsAPI = {
  // Get all questions with optional filters
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });
    return axios.get(`/api/questions?${params.toString()}`);
  },

  // Get questions by topic
  getByTopic: (topic) => {
    return axios.get(`/api/questions/topic/${topic}`);
  },

  // Get single question
  getById: (id) => {
    return axios.get(`/api/questions/${id}`);
  },

  // Create new question (admin)
  create: (questionData) => {
    return axios.post('/api/questions', questionData);
  },

  // Update question (admin)
  update: (id, questionData) => {
    return axios.put(`/api/questions/${id}`, questionData);
  },

  // Delete question (admin)
  delete: (id) => {
    return axios.delete(`/api/questions/${id}`);
  },

  // Get questions summary/stats
  getSummary: () => {
    return axios.get('/api/questions/stats/summary');
  }
};

// Progress API
export const progressAPI = {
  // Get user's progress for all questions
  getAll: () => {
    return axios.get('/api/progress');
  },

  // Get progress for specific question
  getByQuestion: (questionId) => {
    return axios.get(`/api/progress/question/${questionId}`);
  },

  // Update progress for a question
  updateProgress: (questionId, progressData) => {
    return axios.post(`/api/progress/question/${questionId}`, progressData);
  },

  // Get progress statistics
  getStats: () => {
    return axios.get('/api/progress/stats');
  },

  // Get progress by topic
  getByTopic: (topic) => {
    return axios.get(`/api/progress/topic/${topic}`);
  },

  // Delete progress for a question
  deleteProgress: (questionId) => {
    return axios.delete(`/api/progress/question/${questionId}`);
  }
};

// Auth API (already handled in AuthContext, but keeping for consistency)
export const authAPI = {
  login: (credentials) => {
    return axios.post('/api/auth/login', credentials);
  },

  register: (userData) => {
    return axios.post('/api/auth/register', userData);
  },

  getCurrentUser: () => {
    return axios.get('/api/auth/me');
  },

  updateProfile: (profileData) => {
    return axios.put('/api/auth/profile', { profile: profileData });
  }
};

// Sections API
export const sectionsAPI = {
  // Get all sections
  getAll: () => {
    return axios.get('/api/sections');
  },

  // Get single section
  getById: (id) => {
    return axios.get(`/api/sections/${id}`);
  },

  // Create new section
  create: (sectionData) => {
    return axios.post('/api/sections', sectionData);
  },

  // Update section
  update: (id, sectionData) => {
    return axios.put(`/api/sections/${id}`, sectionData);
  },

  // Delete section
  delete: (id) => {
    return axios.delete(`/api/sections/${id}`);
  },

  // Get section statistics
  getStats: (id) => {
    return axios.get(`/api/sections/${id}/stats`);
  }
};

// Topics API
export const topicsAPI = {
  // Get all topics
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });
    return axios.get(`/api/topics?${params.toString()}`);
  },

  // Get topics by section
  getBySection: (sectionName) => {
    return axios.get(`/api/topics/section/${sectionName}`);
  },

  // Get single topic
  getById: (id) => {
    return axios.get(`/api/topics/${id}`);
  },

  // Create new topic
  create: (topicData) => {
    return axios.post('/api/topics', topicData);
  },

  // Update topic
  update: (id, topicData) => {
    return axios.put(`/api/topics/${id}`, topicData);
  },

  // Delete topic
  delete: (id) => {
    return axios.delete(`/api/topics/${id}`);
  },

  // Get topic statistics
  getStats: (id) => {
    return axios.get(`/api/topics/${id}/stats`);
  }
};

// Error handler utility
export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    return {
      message: error.response.data.message || 'An error occurred',
      status: error.response.status
    };
  } else if (error.request) {
    // Request was made but no response received
    return {
      message: 'Network error. Please check your connection.',
      status: 0
    };
  } else {
    // Something else happened
    return {
      message: 'An unexpected error occurred',
      status: -1
    };
  }
};

// Response interceptor for handling common errors
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default {
  questionsAPI,
  progressAPI,
  authAPI,
  sectionsAPI,
  topicsAPI,
  handleAPIError
};
