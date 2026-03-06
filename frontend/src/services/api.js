import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5432';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User API
export const userAPI = {
  create: (data) => api.post('/user/createUser', data),
  getAll: () => api.get('/user/getUser'),
  getById: (id) => api.get(`/user/getUserById/${id}`),
  update: (id, data) => api.put(`/user/updateUser/${id}`, data),
  delete: (id) => api.delete(`/user/deleteUser/${id}`),
};

// Product API
export const productAPI = {
  create: (data) => api.post('/product/createProduct', data),
  getAll: () => api.get('/product/getProduct'),
  getById: (id) => api.get(`/product/getProductById/${id}`),
  update: (id, data) => api.put(`/product/updateProduct/${id}`, data),
  delete: (id) => api.delete(`/product/deleteProduct/${id}`),
};

// Card API
export const cardAPI = {
  create: (data) => api.post('/card/createCard', data),
  getAll: () => api.get('/card/getCard'),
  getById: (id) => api.get(`/card/getCardById/${id}`),
  update: (id, data) => api.put(`/card/updateCard/${id}`, data),
  delete: (id) => api.delete(`/card/deleteCard/${id}`),
};

// Address API
export const addressAPI = {
  create: (data) => api.post('/address/addAddress', data),
  getAll: () => api.get('/address/getAddress'),
  getById: (id) => api.get(`/address/getAddressById/${id}`),
  update: (id, data) => api.put(`/address/updateAddress/${id}`, data),
  delete: (id) => api.delete(`/address/deleteAddress/${id}`),
};

// Admin API
export const adminAPI = {
  create: (data) => api.post('/admin/createAdmin', data),
  getAll: () => api.get('/admin/getAdmin'),
  getById: (id) => api.get(`/admin/getAdminById/${id}`),
  update: (id, data) => api.put(`/admin/updateAdmin/${id}`, data),
  delete: (id) => api.delete(`/admin/deleteAdmin/${id}`),
};

// AdminPay API
export const adminPayAPI = {
  create: (data) => api.post('/adminpay/createCard', data),
  getAll: () => api.get('/adminpay/getCard'),
  getById: (id) => api.get(`/adminpay/getCardById/${id}`),
  update: (id, data) => api.put(`/adminpay/updateCard/${id}`, data),
  delete: (id) => api.delete(`/adminpay/deleteCard/${id}`),
};

export default api;

