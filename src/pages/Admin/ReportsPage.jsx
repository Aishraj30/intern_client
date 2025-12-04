import React, { useEffect, useState } from "react";
import { getAdminReports } from "../../api/adminApi.js";
import { useUI } from "../../context/UIContext.jsx";

export default function ReportsPage(){
  const { setLoading } = useUI();
  const [report, setReport] = useState(null);

  useEffect(()=> {
    (async()=>{
      setLoading(true);
      try {
        const data = await getAdminReports();
        setReport(data || null);
      } catch {}
      finally { setLoading(false); }
    })();
  },[]);

  if (!report) return <div className="opacity-70">No report data</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#007bff] mb-4">Reports</h1>
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow"><div>Students</div><div className="text-xl font-bold">{report.studentCount}</div></div>
        <div className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow"><div>Companies</div><div className="text-xl font-bold">{report.companyCount}</div></div>
        <div className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow"><div>Internships</div><div className="text-xl font-bold">{report.internshipCount}</div></div>
        <div className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow"><div>Applications</div><div className="text-xl font-bold">{report.applicationCount}</div></div>
      </div>
    </div>
  );
}