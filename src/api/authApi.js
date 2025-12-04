import apiClient from "./apiClient";

export const registerStudentApi = (payload) =>
  apiClient.post("/api/auth/register/student", payload).then((r) => r.data);

export const registerCompanyApi = (payload) =>
  apiClient.post("/api/auth/register/company", payload).then((r) => r.data);

export const loginApi = (email, password) =>
  apiClient.post("/api/auth/login", { email, password }).then((r) => r.data);

export const forgotPasswordApi = (email) =>
  apiClient.post("/api/auth/forgot-password", { email }).then((r) => r.data);

export const resetPasswordApi = (token, password) =>
  apiClient.post("/api/auth/reset-password", { token, password }).then((r) => r.data);
