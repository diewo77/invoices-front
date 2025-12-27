import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function login(email: string, password: string) {
  return api.post('/auth/login', { email, password }).then(res => res.data);
}

export function me() {
  return api.get('/auth/me').then(res => res.data);
}
