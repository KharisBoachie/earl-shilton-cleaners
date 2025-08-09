import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:5001/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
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
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const authAPI = {
  login: (email: string, password: string) => 
    api.post('/auth/login', { email, password }),
  me: () => api.get('/auth/me'),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.put('/auth/change-password', { currentPassword, newPassword }),
  getEmployees: () => api.get('/auth/employees'),
  createEmployee: (data: any) =>
    api.post('/auth/employees', data),
  updateEmployee: (id: string, data: any) =>
    api.put(`/auth/employees/${id}`, data),
};

export const bookingsAPI = {
  getAll: (params?: any) => api.get('/bookings', { params }),
  getById: (id: string) => api.get(`/bookings/${id}`),
  updateStatus: (id: string, data: { status: string; scheduledDate?: string; completedDate?: string; rejectionReason?: string }) =>
    api.put(`/bookings/${id}/status`, data),
  approve: (id: string, data: { scheduledDate?: string; quoteAmount?: number; quoteDetails?: string }) =>
    api.put(`/bookings/${id}/approve`, data),
  reject: (id: string, data: { rejectionReason: string }) =>
    api.put(`/bookings/${id}/reject`, data),
  assignEmployee: (id: string, employeeId: string) =>
    api.put(`/bookings/${id}/assign`, { employeeId }),
  addQuote: (id: string, data: { quoteAmount: number; quoteDetails: string }) =>
    api.put(`/bookings/${id}/quote`, data),
  addFeedback: (id: string, data: { customerFeedback: string; rating: number }) =>
    api.put(`/bookings/${id}/feedback`, data),
  getStats: () => api.get('/bookings/stats/overview'),
};

export const reviewsAPI = {
  getAll: (params?: any) => api.get('/reviews', { params }),
  getById: (id: string) => api.get(`/reviews/${id}`),
  approve: (id: string, isApproved: boolean) =>
    api.put(`/reviews/${id}/approve`, { isApproved }),
  toggleFeature: (id: string) => api.put(`/reviews/${id}/feature`),
  respond: (id: string, adminResponse: string) =>
    api.put(`/reviews/${id}/respond`, { adminResponse }),
  delete: (id: string) => api.delete(`/reviews/${id}`),
  getStats: () => api.get('/reviews/stats/overview'),
};

export const dashboardAPI = {
  getOverview: () => api.get('/dashboard/overview'),
  getBookingTrends: (year?: number) => 
    api.get('/dashboard/trends/bookings', { params: { year } }),
  getServiceAnalytics: () => api.get('/dashboard/analytics/services'),
  getEmployeeAnalytics: () => api.get('/dashboard/analytics/employees'),
  getRecentActivity: (limit?: number) =>
    api.get('/dashboard/activity', { params: { limit } }),
};

export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getSettings: () => api.get('/admin/settings'),
  updateSettings: (data: any) => api.put('/admin/settings', data),
};
