import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-lightBg dark:bg-darkBg">

      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-[#0C2A55] shadow-lg p-4 space-y-4">
        <h2 className="text-xl font-bold text-primaryBlue dark:text-primaryYellow">
          Admin Panel
        </h2>

        <nav className="space-y-2">
          <Link to="/admin" className="block p-2 rounded hover:bg-primaryYellow hover:text-black">
            Dashboard
          </Link>
          <Link to="/admin/students" className="block p-2 rounded hover:bg-primaryYellow hover:text-black">
            Manage Students
          </Link>
          <Link to="/admin/companies" className="block p-2 rounded hover:bg-primaryYellow hover:text-black">
            Manage Companies
          </Link>
          <Link to="/admin/internships" className="block p-2 rounded hover:bg-primaryYellow hover:text-black">
            Manage Internships
          </Link>
          <Link to="/admin/applicants" className="block p-2 rounded hover:bg-primaryYellow hover:text-black">
            Applicant Details
          </Link>
          <Link to="/admin/reports" className="block p-2 rounded hover:bg-primaryYellow hover:text-black">
            Reports
          </Link>
          <Link to="/admin/editor" className="block p-2 rounded hover:bg-primaryYellow hover:text-black">
            Layout Editor
          </Link>
        </nav>
      </aside>

      {/* Main Section */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-primaryBlue dark:text-primaryYellow mb-6">
          Welcome, {user?.name}
        </h1>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/admin/students"
            className="p-6 bg-white dark:bg-[#0C2A55] rounded shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">Manage Students</h3>
            <p className="text-sm opacity-70">View, edit, and delete student accounts</p>
          </Link>

          <Link
            to="/admin/companies"
            className="p-6 bg-white dark:bg-[#0C2A55] rounded shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">Manage Companies</h3>
            <p className="text-sm opacity-70">View and control company profiles</p>
          </Link>

          <Link
            to="/admin/internships"
            className="p-6 bg-white dark:bg-[#0C2A55] rounded shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">Manage Internships</h3>
            <p className="text-sm opacity-70">Review all internship postings</p>
          </Link>

          <Link
            to="/admin/applicants"
            className="p-6 bg-white dark:bg-[#0C2A55] rounded shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">Applicant Details</h3>
            <p className="text-sm opacity-70">Track applicants and application flow</p>
          </Link>

          <Link
            to="/admin/reports"
            className="p-6 bg-white dark:bg-[#0C2A55] rounded shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">Reports</h3>
            <p className="text-sm opacity-70">Export analytics and application reports</p>
          </Link>

          <Link
            to="/admin/editor"
            className="p-6 bg-white dark:bg-[#0C2A55] rounded shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">Layout Editor</h3>
            <p className="text-sm opacity-70">Customize homepage sections dynamically</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
