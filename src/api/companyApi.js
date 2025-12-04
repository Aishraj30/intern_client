import apiClient from "./apiClient";

export const getCompanyProfile = () => apiClient.get("/api/company/profile").then((r) => r.data);
export const updateCompanyProfile = (payload) => apiClient.put("/api/company/profile", payload).then((r) => r.data);
export const postInternship = (payload) => apiClient.post("/api/internships", payload).then((r) => r.data);
export const getCompanyInternships = () => apiClient.get("/api/company/internships").then((r) => r.data);
export const getInternshipApplications = (id) => apiClient.get(`/api/company/internships/${id}/applications`).then((r) => r.data);
export const updateApplicationStatus = (appId, status) => apiClient.patch(`/api/company/applications/${appId}/status`, { status }).then((r) => r.data);
