import axios from 'axios';

// API Base URL - Use Vite proxy in development, direct URL in production
// Vite proxy handles /api -> http://localhost:5000/api
const API_BASE_URL = import.meta.env?.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Expense API methods
export const expenseAPI = {
  // Get all expenses
  getAll: async () => {
    const response = await api.get('/expenses');
    return response.data;
  },

  // Get expense by ID
  getById: async (id) => {
    const response = await api.get(`/expenses/${id}`);
    return response.data;
  },

  // Create expense
  create: async (expenseData) => {
    const response = await api.post('/expenses', expenseData);
    return response.data;
  },

  // Update expense
  update: async (id, expenseData) => {
    const response = await api.put(`/expenses/${id}`, expenseData);
    return response.data;
  },

  // Delete expense
  delete: async (id) => {
    const response = await api.delete(`/expenses/${id}`);
    return response.data;
  },

  // Get daily summary
  getDailySummary: async (date) => {
    const response = await api.get(`/expenses/summary/daily/${date}`);
    return response.data;
  },

  // Get monthly summary
  getMonthlySummary: async (year, month) => {
    const response = await api.get(`/expenses/summary/monthly/${year}/${month}`);
    return response.data;
  },

  // Get category summary
  getCategorySummary: async (year, month) => {
    const response = await api.get(`/expenses/summary/categories/${year}/${month}`);
    return response.data;
  }
};

export default api;

