import React, { useEffect, useState } from "react";
import { getAllApplications } from "../../api/adminApi.js";
import { useUI } from "../../context/UIContext.jsx";

export default function ApplicantDetailsPage(){
  const { setLoading } = useUI();
  const [list, setList] = useState([]);

  useEffect(()=> {
    (async()=>{
      setLoading(true);
      try {
        const data = await getAllApplications();
        setList(data || []);
      } catch {}
      finally { setLoading(false); }
    })();
  },[]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#007bff] mb-4">Applicant Details</h1>
      <div className="space-y-4">
        {list.map(a=>(
          <div key={a._id} className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow">
            <div className="flex justify-between"><div><h3 className="font-semibold">{a.student?.name}</h3><div className="text-sm opacity-80">{a.message}</div></div><div><a href={a.resumeUrl} className="px-2 py-1 bg-[#ffc107] rounded">Resume</a></div></div>
          </div>
        ))}
      </div>
    </div>
  );
}