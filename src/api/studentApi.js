import apiClient from "./apiClient";

export const getStudentProfile = () => apiClient.get("/api/student/profile").then((r) => r.data);
export const updateStudentProfile = (formData) =>
  apiClient.put("/api/student/profile", formData).then((r) => r.data);
export const getStudentApplications = () => apiClient.get("/api/student/applications").then((r) => r.data);
export const getStudentCertifications = () => apiClient.get("/api/student/certifications").then((r) => r.data);
// import apiClient from "./apiClient";

export const getMyApplications = () => {
  return apiClient.get("/api/student/applications");
};
