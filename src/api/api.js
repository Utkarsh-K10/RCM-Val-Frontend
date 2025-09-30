import axios from "axios";
const apiBaseUrl = import.meta.env.LOCAL_API_BASE_URL;

const api = axios.create({
  baseURL: apiBaseUrl || "https://rcm-val-backend-1.onrender.com", // backend base (we'll adjust later)
  withCredentials: true, // important for HttpOnly cookies
});

export default api;
