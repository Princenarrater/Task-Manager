import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  signup: (data) => apiClient.post('/auth/signup', data),
  login: (data) => apiClient.post('/auth/login', data),
  getMe: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  updatePreferences: (data) => apiClient.put('/auth/preferences', data),
  getPreferences: () => apiClient.get('/auth/preferences'),
};

// Task APIs
export const taskAPI = {
  // Basic CRUD
  getTasks: (filters = {}) => apiClient.get('/tasks', { params: filters }),
  getTask: (id) => apiClient.get(`/tasks/${id}`),
  createTask: (data) => apiClient.post('/tasks', data),
  updateTask: (id, data) => apiClient.put(`/tasks/${id}`, data),
  deleteTask: (id) => apiClient.delete(`/tasks/${id}`),

  // Comments
  addComment: (taskId, data) => apiClient.post(`/tasks/${taskId}/comments`, data),
  deleteComment: (taskId, commentId) => apiClient.delete(`/tasks/${taskId}/comments/${commentId}`),

  // Collaborators
  addCollaborator: (taskId, data) => apiClient.post(`/tasks/${taskId}/collaborators`, data),
  removeCollaborator: (taskId, collaboratorId) => apiClient.delete(`/tasks/${taskId}/collaborators/${collaboratorId}`),

  // Templates
  getTemplates: () => apiClient.get('/tasks/templates'),
  createTemplate: (taskId) => apiClient.post(`/tasks/${taskId}/create-template`),
  createFromTemplate: (templateId) => apiClient.post(`/tasks/from-template/${templateId}`),

  // Activity Log
  getActivityLog: (taskId) => apiClient.get(`/tasks/${taskId}/activity`),
};

export default apiClient;
