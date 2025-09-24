import axios, { AxiosResponse } from 'axios';
import { AuthResponse, User, Task, TasksResponse, ApiResponse } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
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

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string): Promise<AxiosResponse<AuthResponse>> =>
    api.post('/auth/login', { email, password }),
  
  register: (name: string, email: string, password: string): Promise<AxiosResponse<AuthResponse>> =>
    api.post('/auth/register', { name, email, password }),
  
  getProfile: (token: string): Promise<AxiosResponse<ApiResponse<User>>> =>
    api.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    }),
  
  logout: (): Promise<AxiosResponse<ApiResponse<null>>> =>
    api.post('/auth/logout'),
};

// Tasks API
export const tasksAPI = {
  getTasks: (params?: {
    page?: number;
    limit?: number;
    status?: string;
    priority?: string;
    assignedTo?: string;
    search?: string;
  }): Promise<AxiosResponse<ApiResponse<TasksResponse>>> =>
    api.get('/tasks', { params }),
  
  getTask: (id: string): Promise<AxiosResponse<ApiResponse<Task>>> =>
    api.get(`/tasks/${id}`),
  
  createTask: (taskData: {
    title: string;
    description?: string;
    status?: string;
    priority?: string;
    dueDate?: string;
    assignedTo?: string;
    tags?: string[];
  }): Promise<AxiosResponse<ApiResponse<Task>>> =>
    api.post('/tasks', taskData),
  
  updateTask: (id: string, taskData: {
    title?: string;
    description?: string;
    status?: string;
    priority?: string;
    dueDate?: string;
    assignedTo?: string;
    tags?: string[];
  }): Promise<AxiosResponse<ApiResponse<Task>>> =>
    api.put(`/tasks/${id}`, taskData),
  
  deleteTask: (id: string): Promise<AxiosResponse<ApiResponse<null>>> =>
    api.delete(`/tasks/${id}`),
  
  archiveTask: (id: string): Promise<AxiosResponse<ApiResponse<null>>> =>
    api.patch(`/tasks/${id}/archive`),
};

// Users API
export const usersAPI = {
  getUsers: (params?: {
    page?: number;
    limit?: number;
    role?: string;
    isActive?: boolean;
  }): Promise<AxiosResponse<ApiResponse<{ users: User[]; pagination: any }>>> =>
    api.get('/users', { params }),
  
  getUser: (id: string): Promise<AxiosResponse<ApiResponse<User>>> =>
    api.get(`/users/${id}`),
  
  updateUser: (id: string, userData: {
    name?: string;
    role?: string;
    isActive?: boolean;
  }): Promise<AxiosResponse<ApiResponse<User>>> =>
    api.put(`/users/${id}`, userData),
  
  deleteUser: (id: string): Promise<AxiosResponse<ApiResponse<null>>> =>
    api.delete(`/users/${id}`),
  
  deactivateUser: (id: string): Promise<AxiosResponse<ApiResponse<null>>> =>
    api.patch(`/users/${id}/deactivate`),
  
  activateUser: (id: string): Promise<AxiosResponse<ApiResponse<null>>> =>
    api.patch(`/users/${id}/activate`),
};

export default api;
