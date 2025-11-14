import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const registerUser = (data) => api.post('/auth/register-user', data);
export const registerCollector = (data) => api.post('/auth/register-collector', data);
export const registerAdmin = (data) => api.post('/auth/register-admin', data);
export const loginUser = (data) => api.post('/auth/login-user', data);
export const loginCollector = (data) => api.post('/auth/login-collector', data);
export const loginAdmin = (data) => api.post('/auth/login-admin', data);

// User APIs
export const createRequest = (data) => api.post('/request/create', data);
export const getMyRequests = () => api.get('/request/my');
export const getWeeklyRoute = (pincode) => api.get(`/collector/weekly-route?pincode=${pincode}`);

// Collector APIs
export const getPendingRequests = () => api.get('/collector/requests/pending');
export const acceptRequest = (id, data) => api.post(`/collector/request/accept/${id}`, data);
export const markAsPicked = (id) => api.post(`/collector/request/picked/${id}`);
export const getCollectorRoutes = () => api.get('/collector/routes');

// Admin APIs
export const createCollector = (data) => api.post('/admin/create-collector', data);
export const getCollectors = () => api.get('/admin/collectors');
export const updateCollector = (id, data) => api.put(`/admin/collector/${id}`, data);
export const deleteCollector = (id) => api.delete(`/admin/collector/${id}`);
export const createRoute = (data) => api.post('/admin/routes/add', data);
export const getRoutes = () => api.get('/admin/routes');
export const getRequests = (params) => api.get('/admin/requests', { params });
export const getUsers = () => api.get('/admin/users');
export const getDashboard = () => api.get('/admin/dashboard');

export default api;

