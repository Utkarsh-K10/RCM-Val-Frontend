import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend base (we'll adjust later)
  withCredentials: true, // important for HttpOnly cookies
});

export default api;
