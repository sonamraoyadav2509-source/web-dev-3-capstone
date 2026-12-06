
import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// Automatically attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('edu_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Authentication APIs
export const authApi = {
  login: async (data) => {
    return (await api.post('/auth/login', data)).data;
  },

  signup: async (data) => {
    return (await api.post('/auth/signup', data)).data;
  },

  me: async () => {
    return (await api.get('/auth/me')).data;
  }
};
