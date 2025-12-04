import React, { useEffect, useState } from "react";
import { getAllCompanies } from "../../api/adminApi.js";
import { useUI } from "../../context/UIContext.jsx";

export default function ManageCompaniesPage(){
  const { setLoading } = useUI();
  const [list, setList] = useState([]);

  useEffect(()=> {
    (async()=>{
      setLoading(true);
      try {
        const data = await getAllCompanies();
        setList(data || []);
      } catch {}
      finally { setLoading(false); }
    })();
  },[]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#007bff] mb-4">Manage Companies</h1>
      <div className="bg-[#ffffff] dark:bg-[#007bff] rounded shadow overflow-auto">
        <table className="min-w-full">
          <thead><tr><th className="p-3">Company</th><th className="p-3">Email</th><th className="p-3">Created</th></tr></thead>
          <tbody>
            {list.map(c=>(
              <tr key={c._id} className="border-t"><td className="p-3">{c.companyName || c.name}</td><td className="p-3">{c.email}</td><td className="p-3">{new Date(c.createdAt).toLocaleDateString()}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}