import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useUI } from "../../context/UIContext.jsx";
import apiClient from "../../api/apiClient.js";

export default function StudentDashboard() {
  const { setLoading } = useUI();
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [completion, setCompletion] = useState(0);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [{ data: prof }, { data: apps }] = await Promise.all([
          apiClient.get("/api/student/profile"),
          apiClient.get("/api/student/applications"),
        ]);

        // prof is now flat: { name, email, education, skills, experience, resumeUrl }
        setProfile({
          name: prof.name || "",
          email: prof.email || "",
          education: prof.education || "",
          skills: Array.isArray(prof.skills) ? prof.skills : [],
          experience: prof.experience || "",
          resumeUrl: prof.resumeUrl || "",
        });

        setApplications(apps || []);

        let done = 0;
        if (prof.name) done++;
        if (prof.education) done++;
        if (prof.skills && prof.skills.length) done++;
        if (prof.resumeUrl) done++;
        if (prof.experience) done++;

        setCompletion(Math.round((done / 5) * 100));
      } catch (e) {
        console.error("Dashboard load failed", e);
      } finally {
        setLoading(false);
      }
    })();
  }, [setLoading]);

  if (!profile) return null;

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#007bff] mb-6">Student Dashboard</h1>

      {/* Overview card */}
      <div className="bg-white dark:bg-[#0C2A55] p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold">Welcome, {profile.name}</h2>
        <p className="text-sm opacity-80">{profile.email}</p>

        <div className="mt-4 flex flex-wrap gap-6">
          <div>
            <p className="text-sm opacity-70">Profile Completion</p>
            <p className="text-lg font-bold">{completion}%</p>
          </div>
          <div>
            <p className="text-sm opacity-70">Applications Submitted</p>
            <p className="text-lg font-bold">{applications.length}</p>
          </div>
          <div>
            <p className="text-sm opacity-70">Resume</p>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#007bff] underline"
              >
                View
              </a>
            ) : (
              <span className="text-red-600">Not Uploaded</span>
            )}
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Link
          to="/student/profile"
          className="bg-[#ffffff] dark:bg-[#007bff] p-6 rounded shadow block hover:opacity-90 transition"
        >
          Profile Completion
        </Link>

        <Link
          to="/student/applications"
          className="bg-[#ffffff] dark:bg-[#007bff] p-6 rounded shadow block hover:opacity-90 transition"
        >
          Your Applications ({applications.length})
        </Link>

        <Link
          to="/student/applications"
          className="bg-[#ffffff] dark:bg-[#007bff] p-6 rounded shadow block hover:opacity-90 transition"
        >
          Application Status
        </Link>
        <Link
  to="/student/certificates"
  className="bg-[#ffffff] dark:bg-[#007bff] p-6 rounded shadow block hover:opacity-90 transition"
>
  Certificates
</Link>

      </div>

      {/* Quick profile snapshot */}
      <div className="mt-6 bg-white dark:bg-[#0C2A55] p-6 rounded shadow">
        <h2 className="text-lg font-semibold">Quick Profile Overview</h2>
        <div className="mt-2 text-sm opacity-80 space-y-1">
          <p>
            <strong>Education:</strong> {profile.education || "Not added"}
          </p>
          <p>
            <strong>Skills:</strong>{" "}
            {profile.skills.length ? profile.skills.join(", ") : "Not added"}
          </p>
          <p>
            <strong>Experience:</strong>{" "}
            {profile.experience || "Not added"}
          </p>
        </div>
      </div>
    </div>
  );
}
