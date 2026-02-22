import axios from 'axios';

//axios intercepter for request and response separation (dynamic axios)

const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000/api',  // Change to your API
  headers: {
    "Content-Type": "application/json",
  },
});

//default token management for all api
axiosInstance.interceptors.request.use(
  (config) => {
    config.headers['Cache-Control'] = 'no-cache';
    config.headers['Pragma'] = 'no-cache';
    config.headers['Expires'] = '0';
    if (!config.skipAuth) {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

//response management for all api
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
