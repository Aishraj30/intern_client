import React, { useEffect, useState } from "react";
import { exportApplications } from "../../api/adminApi.js";
import { useUI } from "../../context/UIContext.jsx";

export default function ExportApplicationsPage(){
  const { setLoading } = useUI();
  const [data, setData] = useState(null);

  useEffect(()=> {
    (async()=>{
      setLoading(true);
      try {
        const d = await exportApplications();
        setData(d);
      } catch {}
      finally { setLoading(false); }
    })();
  },[]);

  const download = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `applications_${Date.now()}.json`;
    a.click();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#007bff] mb-4">Export Apply Forms</h1>
      <div className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow">
        <button onClick={download} className="px-4 py-2 bg-[#007bff] text-[#ffffff] rounded">Download JSON</button>
        <div className="mt-4">
          {data ? <pre className="max-h-96 overflow-auto text-xs">{JSON.stringify(data, null, 2)}</pre> : <div className="opacity-70">No export data</div>}
        </div>
      </div>
    </div>
  );
}