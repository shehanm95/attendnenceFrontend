// src/api.ts
import axios, { type AxiosInstance } from 'axios';
import { toast } from 'react-toastify';

// Create Axios instance
const api: AxiosInstance = axios.create({
  baseURL: 'http://localhost:8080/api/v1/',
  // ✅ Do NOT set 'Content-Type' globally
  // Axios will handle it automatically based on the request
});

// ✅ Optional: Response interceptor for toast notifications
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'An error occurred';

    // Show toast if error exists
    toast.error(errorMessage);

    return Promise.reject(error);
  }
);

export default api;
