import React, { useEffect, useState } from "react";
import apiClient from "../../api/apiClient";
import { useParams } from "react-router-dom";

export default function InternshipApplicationsPage() {
  const { id } = useParams();
  const [apps, setApps] = useState([]);
  const [msgText, setMsgText] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = await apiClient.get(`/api/company/internships/${id}/applicants`);
      setApps(data || []);
    })();
  }, []);

  const sendMessage = async (appId) => {
    await apiClient.post(`/api/company/applications/${appId}/message`, { message: msgText });
    alert("Message sent");
    setMsgText("");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Applicants</h1>

      {apps.map(a => (
        <div key={a._id} className="bg-white p-4 rounded shadow mt-4">
          <p><strong>{a.student.name}</strong> ({a.student.email})</p>
          <p>Status: {a.status}</p>

          {a.student.resumeUrl && (
            <a href={a.student.resumeUrl} target="_blank" className="text-blue-500 underline">
              View Resume
            </a>
          )}

          <textarea
            className="w-full border p-2 mt-2"
            placeholder="Write message..."
            value={msgText}
            onChange={e => setMsgText(e.target.value)}
          />

          <button onClick={() => sendMessage(a._id)} className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">
            Send Message
          </button>

          <div className="mt-3 bg-gray-100 p-2 rounded">
            {a.messages?.map((m, i) => (
              <p key={i}>
                <strong>{m.sender}:</strong> {m.text}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
