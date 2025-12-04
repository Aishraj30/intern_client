// src/api/applicationapi.js
import apiClient from "./apiClient.js";

export const applyToInternship = async (internshipId) => {
  console.log("Sending internshipId:", internshipId); // debug
  return await apiClient.post("/api/student/apply", { internshipId });
};
