import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-hospital-backend-75qe.onrender.com"
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;