import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:7000",
  headers: { "Content-Type": "application/json" }
});

// attach token if present
apiClient.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem("intern_user");
    const user = raw ? JSON.parse(raw) : null;
    if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  } catch (e) {}
  return config;
});

export default apiClient;
