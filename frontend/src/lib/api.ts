import axios from 'axios';
import { API_URL } from '../config';

const getToken = () => {
  try {
    const raw = localStorage.getItem('voxa-auth');
    return raw ? (JSON.parse(raw).state?.token ?? null) : null;
  } catch {
    return null;
  }
};

export const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('voxa-auth');
      window.dispatchEvent(new Event('voxa:unauthorized'));
    }
    return Promise.reject(error);
  },
);

export const apiErrorMessage = (error: unknown, fallback = 'Something went wrong'): string => {
  if (axios.isAxiosError(error)) return error.response?.data?.error ?? fallback;
  return fallback;
};