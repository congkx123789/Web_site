import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const salesService = {
  getOverview: () => api.get('/statistics/sales'),
  getTopCustomers: () => api.get('/statistics/top-customers'),
};

export const analyticsService = {
  getPivotData: () => api.get('/statistics/pivot'),
};

export const customerService = {
  search: (q) => api.get('/customers', { params: { q } }),
};

export const orderService = {
  search: (q) => api.get('/orders', { params: { q } }),
};

export const productService = {
  search: (q) => api.get('/products', { params: { q } }),
};

export const chatbotService = {
  query: (message) => api.post('/chatbot/query', { query: message }),
};

export default api;
