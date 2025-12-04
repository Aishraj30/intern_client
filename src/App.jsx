import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";
import RoleProtectedRoute from "./Components/RoleProtectedRoute.jsx";

/* Home */
import HomePage from "./pages/home/HomePage.jsx";

/* Auth */
import LoginPage from "./pages/auth/LoginPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";
import CompanyLoginPage from "./pages/auth/CompanyLoginPage.jsx";
import CompanyRegisterPage from "./pages/auth/CompanyRegisterPage.jsx";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage.jsx";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage.jsx";

/* Student */
import StudentDashboard from "./pages/Student/StudentDashboard.jsx";
import StudentProfilePage from "./pages/Student/StudentProfilePage.jsx";
import ResumeBuilderPage from "./pages/Student/ResumeBuilderPage.jsx";
import CertificationsPage from "./pages/Student/StudentCertificates.jsx";
import StudentApplications from "./pages/Student/StudentApplications.jsx";

/* Company */
import CompanyDashboard from "./pages/Company/CompanyDasboard.jsx";
import AllInternships from "./pages/Company/AllInternships.jsx";
import CompanyProfilePage from "./pages/Company/CompanyProfilePage.jsx";
import PostInternshipPage from "./pages/Company/PostInternshipPage.jsx";
import CompanyInternshipsPage from "./pages/Company/CompanyInternshipsPage.jsx";
import InternshipApplicationsPage from "./pages/Company/InternshipApplicationsPage.jsx";

/* Admin */
import AdminLoginPage from "./pages/Admin/AdminLoginPAge.jsx";
import AdminDashboard from "./pages/Admin/AdminDashboard.jsx";
import ManageStudentsPage from "./pages/Admin/ManageStudentsPage.jsx";
import ManageCompaniesPage from "./pages/Admin/ManageCompaniesPage.jsx";
import ManageInternshipsPage from "./pages/Admin/ManageInternshipPage.jsx";
import ApplicantDetailsPage from "./pages/Admin/AppplicantDetailsPage.jsx";
import ReportsPage from "./pages/Admin/ReportsPage.jsx";
import LayoutEditorPage from "./pages/Admin/LayoutEditorPage.jsx";
import ExportApplicationsPage from "./pages/Admin/ExportApplicationsPage.jsx";
import StudentCertificates from "./pages/Student/StudentCertificates.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-lightBG dark:bg-darkBG text-textDark dark:text-textLight transition">
      <Navbar />

      <main className="px-4 md:px-8 lg:px-16 py-8">
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/company/login" element={<CompanyLoginPage />} />
          <Route path="/company/register" element={<CompanyRegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* ================= STUDENT ================= */}
          <Route
            path="/student"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="student">
                  <StudentDashboard />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/profile"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="student">
                  <StudentProfilePage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/applications"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="student">
                  <StudentApplications />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/resume"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="student">
                  <ResumeBuilderPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/certifications"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="student">
                  <CertificationsPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
  path="/student/certificates"
  element={
    <ProtectedRoute>
      <RoleProtectedRoute role="student">
        <StudentCertificates />
      </RoleProtectedRoute>
    </ProtectedRoute>
  }
/>


          {/* ================= COMPANY ================= */}
          <Route
            path="/company"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="company">
                  <CompanyDashboard />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/company/profile"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="company">
                  <CompanyProfilePage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/company/post-internship"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="company">
                  <PostInternshipPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/internship"
            element={
           
              
                  <AllInternships/>
                
              
            }
          />

          <Route
            path="/company/internships"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="company">
                  <CompanyInternshipsPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

       <Route
  path="/company/internships/:id/applications"
  element={
    <ProtectedRoute>
      <RoleProtectedRoute role="company">
        <InternshipApplicationsPage />
      </RoleProtectedRoute>
    </ProtectedRoute>
  }
/>

          {/* ================= ADMIN ================= */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="admin">
                  <AdminDashboard />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/students"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="admin">
                  <ManageStudentsPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/companies"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="admin">
                  <ManageCompaniesPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/internships"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="admin">
                  <ManageInternshipsPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/applications"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="admin">
                  <ApplicantDetailsPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="admin">
                  <ReportsPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/layout"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="admin">
                  <LayoutEditorPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/export"
            element={
              <ProtectedRoute>
                <RoleProtectedRoute role="admin">
                  <ExportApplicationsPage />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
