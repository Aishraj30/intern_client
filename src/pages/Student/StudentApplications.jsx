import React, { useEffect, useState } from "react";
import { getMyApplications } from "../../api/studentApi";

export default function StudentApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const { data } = await getMyApplications();
      setApplications(data);
    } catch (err) {
      console.error(err);
    }
  };

  const statusColor = {
    pending: "bg-yellow-500",
    accepted: "bg-green-600",
    rejected: "bg-red-600",
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-primaryBlue">
        My Applications
      </h1>

      {applications.length === 0 ? (
        <p>You have not applied to any internships yet.</p>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app._id}
              className="p-4 bg-white rounded shadow flex justify-between items-center"
            >
              <div>
                <h2 className="font-bold text-lg">{app.internship?.title}</h2>
                <p className="text-sm opacity-70">
                  {app.internship?.company?.companyName}
                </p>
              </div>

              <span
                className={`px-3 py-1 text-white rounded ${statusColor[app.status]}`}
              >
                {app.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
