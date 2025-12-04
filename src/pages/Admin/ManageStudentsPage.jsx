import React, { useEffect, useState } from "react";
import { getAllStudents } from "../../api/adminApi.js";
import { useUI } from "../../context/UIContext.jsx";

export default function ManageStudentsPage() {
  const { setLoading } = useUI();
  const [list, setList] = useState([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await getAllStudents();
        setList(data || []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#007bff] mb-6">Manage Students</h1>

      <div className="bg-[#ffffff] dark:bg-[#007bff] rounded shadow overflow-auto p-4">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-200 dark:bg-[#0C2A55] text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Skills</th>
              <th className="p-3">Education</th>
              <th className="p-3">Profile Status</th>
              <th className="p-3">Resume</th>
              <th className="p-3">Created</th>
            </tr>
          </thead>

          <tbody>
            {list.map((s) => (
              <tr key={s._id} className="border-t">
                <td className="p-3">{s.name}</td>
                <td className="p-3">{s.email}</td>
                <td className="p-3 capitalize">{s.role}</td>
                <td className="p-3">{s.profile?.skills?.join(", ") || "N/A"}</td>
                <td className="p-3">{s.profile?.education || "N/A"}</td>
                <td className="p-3">
                  {s.profile ? (
                    <span className="text-green-600 font-semibold">Complete</span>
                  ) : (
                    <span className="text-red-600 font-semibold">Incomplete</span>
                  )}
                </td>

                <td className="p-3">
                  {s.profile?.resumeUrl ? (
                    <a
                      href={s.profile.resumeUrl}
                      target="_blank"
                      className="text-blue-600 underline"
                    >
                      View
                    </a>
                  ) : (
                    "Not Uploaded"
                  )}
                </td>

                <td className="p-3">{new Date(s.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
