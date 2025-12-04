import React, { useEffect, useState } from "react";
import apiClient from "../../api/apiClient.js";
import { useUI } from "../../context/UIContext.jsx";

export default function CompanyProfilePage() {
  const { setLoading } = useUI();
  const [profile, setProfile] = useState({
    companyName: "",
    industry: "",
    description: "",
    email: "",
  });

  const [msg, setMsg] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get("/api/company/profile");

        if (!mounted) return;

        // Backend may return:
        // { user: { email }, companyName, industry, description }
        const userPart = data.user || data;
        const compPart = data.profile || data;

        setProfile({
          companyName: compPart.companyName || "",
          industry: compPart.industry || "",
          description: compPart.description || "",
          email: userPart.email || "", // read-only
        });
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [setLoading]);

  const save = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      setLoading(true);
      await apiClient.put("/api/company/profile", {
        companyName: profile.companyName,
        industry: profile.industry,
        description: profile.description,
      });
      setMsg("Profile updated successfully 🎉");
    } catch (err) {
      console.error(err);
      setMsg("Failed to update profile ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-[#007bff] mb-6">Company Profile</h1>

      {msg && (
        <div
          className={`mb-4 p-3 rounded ${
            msg.includes("Failed") ? "bg-red-200" : "bg-green-200"
          }`}
        >
          {msg}
        </div>
      )}

      <form
        onSubmit={save}
        className="bg-[#ffffff] dark:bg-[#0C2A55] p-6 rounded shadow space-y-4"
      >
        <div>
          <label className="text-sm font-medium">Company Name</label>
          <input
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-white"
            placeholder="e.g. Infosys, TCS"
            value={profile.companyName}
            onChange={(e) =>
              setProfile((p) => ({ ...p, companyName: e.target.value }))
            }
          />
        </div>

        <div>
          <label className="text-sm font-medium">Industry</label>
          <input
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-white"
            placeholder="e.g. IT / Software / Marketing"
            value={profile.industry}
            onChange={(e) =>
              setProfile((p) => ({ ...p, industry: e.target.value }))
            }
          />
        </div>

        <div>
          <label className="text-sm font-medium">Description</label>
          <textarea
            rows={4}
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-white"
            placeholder="Tell students about your company"
            value={profile.description}
            onChange={(e) =>
              setProfile((p) => ({ ...p, description: e.target.value }))
            }
          />
        </div>

        <div>
          <label className="text-sm font-medium">Email (read-only)</label>
          <input
            disabled
            className="w-full p-3 rounded border bg-gray-100 dark:bg-[#1f2937] dark:text-white cursor-not-allowed"
            value={profile.email}
          />
        </div>

        <button
          className="w-full py-3 bg-[#007bff] text-white rounded hover:bg-[#0056b3] transition"
        >
          Save
        </button>
      </form>
    </div>
  );
}
