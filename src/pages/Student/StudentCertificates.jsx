import React, { useEffect, useState } from "react";
import apiClient from "../../api/apiClient.js";
import { useUI } from "../../context/UIContext.jsx";

export default function CertificationsPage(){
  const { setLoading } = useUI();
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    (async ()=>{
      setLoading(true);
      const { data } = await apiClient.get("/api/student/certificates");
      setCerts(data);
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#007bff] mb-6">Your Certificates</h1>
      {certs.length === 0 && <p>No certificates yet.</p>}

      {certs.map(c => (
        <div key={c._id} className="p-4 bg-white rounded shadow mb-3">
          <h2 className="font-semibold">{c.internship.title}</h2>
          <p>{c.company.companyName}</p>
          <p>Issued: {new Date(c.issuedDate).toLocaleDateString()}</p>
          <a
            href={`http://localhost:7000/api/student/certificates/${c._id}/download`}
            className="text-blue-600 underline mt-2 inline-block"
          >
            Download Certificate
          </a>
        </div>
      ))}
    </div>
  );
}
