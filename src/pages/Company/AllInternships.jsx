import React, { useEffect, useState } from "react";
import apiClient from "../../api/apiClient.js";
import { useUI } from "../../context/UIContext.jsx";
import { applyToInternship } from "../../api/applicationapi.js";

export default function AllInternships() {
  const { setLoading } = useUI();
  const [list, setList] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get("/api/internships");
        console.log("📌 Internships loaded:", data);
        setList(data || []);
      } catch (err) {
        console.error("Internship fetch failed:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filteredList = list.filter(
    (i) =>
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.company?.companyName?.toLowerCase().includes(search.toLowerCase())
  );

  const handleApply = async (id) => {
    try {
      setLoading(true);
      const res = await applyToInternship(id);
      alert("🎉 Application submitted successfully!");
      console.log("📌 Apply Response:", res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Already applied or server error");
      console.error("❌ Apply Error:", err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-[#007bff]">All Internships</h1>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search internships or companies..."
        className="w-full p-3 rounded border dark:bg-[#212529] dark:text-white"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* No data */}
      {!filteredList.length && (
        <p className="text-center text-gray-500 mt-6">No internships found.</p>
      )}

      {/* Internships List */}
      <div className="grid gap-4">
        {filteredList.map((i) => (
          <div
            key={i._id}
            className="p-5 bg-white dark:bg-[#0C2A55] rounded-xl shadow flex justify-between items-start"
          >
            <div>
              <h2 className="font-semibold text-lg">{i.title}</h2>

              {i.company?.companyName && (
                <p className="text-sm text-gray-600 dark:text-white/80 mt-1">
                  {i.company.companyName}
                </p>
              )}

              <p className="text-sm opacity-80 mt-2">
                {(i.description || "").slice(0, 150)}...
              </p>

              <div className="mt-3 text-sm space-y-1">
                {i.location && <p><strong>Location:</strong> {i.location}</p>}
                {i.stipend && <p><strong>Stipend:</strong> {i.stipend}</p>}
                {i.duration && <p><strong>Duration:</strong> {i.duration}</p>}
              </div>
            </div>

            <button
              onClick={() => handleApply(i._id)}
              className="px-4 py-2 bg-[#F2C200] text-black rounded hover:bg-yellow-500 transition"
            >
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
