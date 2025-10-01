import axios from "axios";

const api = axios.create({
  baseURL: "https://rcm-val-backend-1.onrender.com", // backend base (we'll adjust later)
  withCredentials: true, // important for HttpOnly cookies
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
