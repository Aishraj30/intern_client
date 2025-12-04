import apiClient from "./apiClient";

export const getAdminReports = () => apiClient.get("/api/admin/reports").then((r) => r.data);
export const getAllStudents = async () => {
  const { data } = await apiClient.get("/api/admin/students");
  return data;
};
export const getAllCompanies = () => apiClient.get("/api/admin/companies").then((r) => r.data);
export const getAllInternships = () => apiClient.get("/api/admin/internships").then((r) => r.data);
export const getAllApplications = () => apiClient.get("/api/admin/applications").then((r) => r.data);
export const exportApplications = () => apiClient.get("/api/admin/export-applications").then((r) => r.data);
