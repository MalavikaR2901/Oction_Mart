// src/api/index.ts
import axios from 'axios';
import { config } from '@/config/environment';
import toast from 'react-hot-toast';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: config.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// Request interceptor to include authentication tokens
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Token ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      const url = error.config?.url;

      console.error("API error:", {
        status,
        data,
        url,
        method: error.config?.method,
        payload: error.config?.data,
      });

      // Show toast notifications
      switch (status) {
        case 401:
          toast.error("Unauthorized. Please log in again.");
          if (typeof window !== 'undefined') {
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            window.location.href = '/buyer-login-app';
          }
          break;
        case 403:
          toast.error("Access forbidden.");
          break;
        case 404:
          toast.error(`Resource not found: ${url}`);
          break;
        case 500:
          toast.error("Server error. Please try again later.");
          break;
        default:
          toast.error(data?.detail || "Unexpected API error");
      }
    } else if (error.request) {
      console.error("Network error:", error.request);
      toast.error("Network error. Please check your internet connection.");
    } else {
      console.error("Unexpected error:", error.message);
      toast.error(`Error: ${error.message}`);
    }

    return Promise.reject(error);
  }
);

export default api;
