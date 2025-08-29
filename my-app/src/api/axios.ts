import axios, { type AxiosInstance } from 'axios';
import { toast } from 'react-toastify';

// Create Axios instance
const api: AxiosInstance = axios.create({
  baseURL: 'http://localhost:8080/api/v1/',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor: handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage = error.response?.data?.message || 'An error occurred';
    toast.error(errorMessage);
    return Promise.reject(error);
  }
);

export default api;