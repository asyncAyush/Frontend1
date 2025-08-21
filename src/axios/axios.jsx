import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: "https://backend1-1-cfqx.onrender.com", // backend API root
  withCredentials: true, // send cookies/sessions if needed
});

// Add request interceptor for JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // optional if using JWT
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor (optional)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error("Unauthorized! Please login again.");
    }
    return Promise.reject(error);
  }
);

export default api;
