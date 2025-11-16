import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

export interface Task {
  _id: string;
  title: string;
  description: string;
  category: 'Work' | 'School' | 'Personal';
  priority: 'Low' | 'Medium' | 'High';
  dueDate?: string;
  isCompleted: boolean;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
}

interface TaskFilters {
  category?: string;
  isCompleted?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

interface PaginatedTasks {
  tasks: Task[];
  page: number;
  pages: number;
  total: number;
}

interface TaskStats {
  stats: Array<{
    category: string;
    total: number;
    completed: number;
    pending: number;
  }>;
  summary: {
    total: number;
    completed: number;
    pending: number;
  };
}

// Create axios instance with auth token
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getTasks = async (filters: TaskFilters = {}): Promise<PaginatedTasks> => {
  const params = new URLSearchParams();
  
  // Add filters to query params
  if (filters.category) params.append('category', filters.category);
  if (filters.isCompleted !== undefined) params.append('isCompleted', String(filters.isCompleted));
  if (filters.sortBy) params.append('sortBy', filters.sortBy);
  if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
  if (filters.page) params.append('page', String(filters.page));
  if (filters.limit) params.append('limit', String(filters.limit));

  const response = await api.get('', { params });
  return response.data;
};

export const getTaskById = async (id: string): Promise<Task> => {
  const response = await api.get(`/${id}`);
  return response.data;
};

export const createTask = async (taskData: Omit<Task, '_id' | 'user' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
  const response = await api.post('', taskData);
  return response.data;
};

export const updateTask = async (id: string, taskData: Partial<Task>): Promise<Task> => {
  const response = await api.put(`/${id}`, taskData);
  return response.data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/${id}`);
};

export const getTaskStats = async (): Promise<TaskStats> => {
  const response = await api.get('/stats');
  return response.data;
};

export const toggleTaskCompletion = async (id: string, isCompleted: boolean): Promise<Task> => {
  const response = await api.put(`/${id}`, { isCompleted });
  return response.data;
};
