import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useUI } from "../../context/UIContext.jsx";
import apiClient from "../../api/apiClient.js";
import { applyToInternship } from "../../api/applicationapi.js";

const handleApply = async (id) => {
  try {
    await applyToInternship(id);
    alert("Application submitted successfully!");
  } catch (err) {
    alert(err.response?.data?.message || "Already applied or server error");
  }
};

export default function HomePage() {
  const { setLoading } = useUI();
  const [internships, setInternships] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [offerInfo, setOfferInfo] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const [internRes, notifRes, wblRes, offerRes] = await Promise.all([
          apiClient.get("/api/home/internships-preview").then((r) => r.data),
          apiClient.get("/api/home/notifications").then((r) => r.data),
          apiClient.get("/api/home/wbl-programs").then((r) => r.data),
          apiClient.get("/api/home/offer-letter-info").then((r) => r.data),
        ]);

        if (!mounted) return;

        setInternships(internRes || []);
        setNotifications(notifRes || []);
        setPrograms(wblRes || []);
        setOfferInfo(offerRes || null);
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-10">
      {/* HERO */}
      <section className="bg-[#007bff] text-white rounded-2xl p-10 shadow">
        <h1 className="text-4xl font-extrabold">Launch Your Career 🚀</h1>
        <p className="mt-3 max-w-2xl text-lg">
          Explore internships, real projects, and work-based learning programs.
        </p>
        <div className="mt-6 flex gap-4 flex-wrap">
          <Link to="/login" className="px-6 py-2 bg-[#ffc107] text-black rounded font-medium">
            Login
          </Link>
          <Link to="/company/register" className="px-6 py-2 bg-white text-[#007bff] rounded font-medium">
            Register
          </Link>
          <Link to="/company/post-internship" className="px-6 py-2 border border-white rounded font-medium">
            Post Internship
          </Link>
        </div>
      </section>

      {/* WBL PROGRAMS */}
      <section>
        <h2 className="text-2xl font-bold text-[#007bff]">Work-Based Learning Programs</h2>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          {programs.map((p) => (
            <div key={p.id} className="p-4 bg-white rounded shadow">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm opacity-80">{p.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LATEST INTERNSHIPS */}
      <section>
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-[#007bff]">Latest Internships</h2>

          <Link to="/internship" className="text-[#007bff] underline font-medium">
            View All →
          </Link>
        </div>

        {internships.length === 0 ? (
          <p className="mt-4 text-gray-500">No internships available right now.</p>
        ) : (
          <div className="grid gap-4 mt-4">
            {internships.map((i) => (
              <div key={i._id} className="p-4 bg-white rounded shadow flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{i.title}</h3>
                  <p className="text-sm opacity-80 mt-1">
                    {i.description?.slice(0, 120)}...
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {i.company?.companyName || "Company"}
                  </p>
                </div>

                <button
                  onClick={() => handleApply(i._id)}
                  className="mt-2 px-3 py-1 bg-[#ffc107] text-black rounded font-medium hover:opacity-90"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* NOTIFICATIONS */}
      <section>
        <h2 className="text-2xl font-bold text-[#007bff]">Notifications</h2>

        <div className="mt-3 space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className="p-3 bg-white rounded shadow">
              <strong>{n.title}</strong>
              <p className="text-sm opacity-80">{n.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OFFER LETTER INFO */}
      <section className="p-4 bg-white rounded shadow">
        <h3 className="font-semibold">Offer Letter & Certification</h3>
        <p className="text-sm mt-2 opacity-80">{offerInfo?.summary}</p>
      </section>
    </div>
  );
}
