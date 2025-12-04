import React, { useEffect, useState } from "react";
import { getAllInternships } from "../../api/adminApi.js";
import { useUI } from "../../context/UIContext.jsx";

export default function ManageInternshipsPage(){
  const { setLoading } = useUI();
  const [list, setList] = useState([]);

  useEffect(()=> {
    (async()=>{
      setLoading(true);
      try {
        const data = await getAllInternships();
        setList(data || []);
      } catch {}
      finally { setLoading(false); }
    })();
  },[]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#007bff] mb-4">Manage Internships</h1>
      <div className="space-y-4">
        {list.map(i=>(
          <div key={i._id} className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow">
            <div className="flex justify-between"><div><h3 className="font-semibold">{i.title}</h3><div className="text-sm opacity-80">{i.description?.slice(0,120)}</div></div><div className="text-sm">{i.company?.companyName}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}