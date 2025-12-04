import React, { useEffect, useState } from "react";
import { useUI } from "../../context/UIContext.jsx";
import apiClient from "../../api/apiClient.js";

export default function StudentProfilePage() {
  const { setLoading } = useUI();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    education: "",
    skills: "",
    experience: "",
    resumeUrl: "",
  });

  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    let mounted = true;

    (async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get("/api/student/profile");

        if (!mounted || !data) return;

        // Handle both possible shapes:
        // 1) { name, email, education, skills, experience, resumeUrl }
        // 2) { user: { name, email }, profile: { education, skills, experience, resumeUrl } }
        const userPart = data.user || data;
        const profilePart = data.profile || data;

        setProfile((prev) => ({
          ...prev,
          name: userPart.name ?? prev.name,
          email: userPart.email ?? prev.email,
          education: profilePart.education ?? "",
          skills: Array.isArray(profilePart.skills)
            ? profilePart.skills.join(", ")
            : profilePart.skills || "",
          experience: profilePart.experience ?? "",
          resumeUrl: profilePart.resumeUrl ?? "",
        }));
      } catch (err) {
        console.error("Failed to load profile", err);
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [setLoading]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    const fd = new FormData();
    fd.append("name", profile.name);
    fd.append("education", profile.education);
    fd.append("skills", profile.skills); // comma separated string is fine, backend can split
    fd.append("experience", profile.experience);
    if (file) fd.append("resume", file);

    try {
      setLoading(true);
      await apiClient.put("/api/student/profile", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMsg("Profile saved.");
    } catch (err) {
      console.error("Save failed", err);
      setMsg("Save failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-[#007bff] mb-6">
        Student Profile
      </h1>

      {msg && (
        <div className="mb-4 p-3 bg-[#dcfce7] dark:bg-[#14532d] text-sm rounded">
          {msg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-[#ffffff] dark:bg-[#007bff] p-6 rounded shadow space-y-4"
      >
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            value={profile.name}
            onChange={handleChange("name")}
            required
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]"
            placeholder="Enter your full name"
          />
        </div>

        {/* Email (read-only) */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            value={profile.email}
            readOnly
            className="w-full p-3 rounded border bg-gray-100 dark:bg-[#1f2933] dark:text-[#ffffff] cursor-not-allowed"
          />
        </div>

        {/* Education */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Education / Qualification
          </label>
          <textarea
            value={profile.education}
            onChange={handleChange("education")}
            rows={3}
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]"
            placeholder="e.g. B.Tech CSE, 3rd Year, RGPV"
          />
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Skills (comma separated)
          </label>
          <input
            value={profile.skills}
            onChange={handleChange("skills")}
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]"
            placeholder="e.g. React, Node.js, MongoDB"
          />
        </div>

        {/* Experience */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Experience (optional)
          </label>
          <textarea
            value={profile.experience}
            onChange={handleChange("experience")}
            rows={3}
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]"
            placeholder="Internships, projects, part-time work etc."
          />
        </div>

        {/* Resume upload */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Resume (PDF only)
          </label>

          {profile.resumeUrl && (
            <div className="mb-2">
              <a
                href={profile.resumeUrl}
                className="text-[#007bff] underline"
                target="_blank"
                rel="noreferrer"
              >
                View current resume
              </a>
            </div>
          )}

          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="mt-1"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-[#007bff] text-[#ffffff] rounded hover:bg-[#0056b3] transition"
        >
          Save
        </button>
      </form>
    </div>
  );
}
