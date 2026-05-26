import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auto Inject Access Token Interceptor
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Self-Healing Auto Token Rotation Interceptor on 401 Expired
let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

api.interceptors.response.use((response) => response, async (error) => {
  const originalRequest = error.config;

  if (error.response?.status === 401 && !originalRequest._retry) {
    if (isRefreshing) {
      return new Promise(function(resolve, reject) {
        failedQueue.push({ resolve, reject });
      }).then(token => {
        originalRequest.headers['Authorization'] = 'Bearer ' + token;
        return api(originalRequest);
      }).catch(err => {
        return Promise.reject(err);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    const rToken = useAuthStore.getState().refreshToken;
    if (!rToken) {
      useAuthStore.getState().clearAuth();
      return Promise.reject(error);
    }

    try {
      const res = await axios.post('/api/auth/refresh', { refreshToken: rToken });
      const { accessToken, refreshToken } = res.data;
      
      useAuthStore.getState().updateAccessToken(accessToken);
      // Optional: Update refresh token if server supports continuous rotation
      if (refreshToken) {
        useAuthStore.getState().setAuth(useAuthStore.getState().user!, accessToken, refreshToken);
      }

      processQueue(null, accessToken);
      originalRequest.headers['Authorization'] = 'Bearer ' + accessToken;
      return api(originalRequest);
    } catch (err) {
      processQueue(err, null);
      useAuthStore.getState().clearAuth();
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  }

  return Promise.reject(error);
});
