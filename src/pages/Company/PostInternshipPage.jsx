import React, { useState } from "react";
import { useUI } from "../../context/UIContext.jsx";
import apiClient from "../../api/apiClient.js";

export default function PostInternshipPage(){
  const { setLoading } = useUI();
  const [form, setForm] = useState({ title:"", description:"", stipend:"", duration:"", location:"" });
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      setLoading(true);
      await apiClient.post("/api/internships", form);
      setMsg("Posted");
    } catch { setMsg("Failed"); } finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-[#007bff] mb-6">Post Internship</h1>
      {msg && <div className="mb-4 p-3 bg-[#dcfce7] rounded">{msg}</div>}
      <form onSubmit={handleSubmit} className="bg-[#ffffff] dark:bg-[#007bff] p-6 rounded shadow space-y-4">
        <input className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" placeholder="Title" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} />
        <textarea className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" placeholder="Description" value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} />
        <input className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" placeholder="Stipend" value={form.stipend} onChange={e=>setForm(f=>({...f,stipend:e.target.value}))} />
        <input className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" placeholder="Duration" value={form.duration} onChange={e=>setForm(f=>({...f,duration:e.target.value}))} />
        <input className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" placeholder="Location" value={form.location} onChange={e=>setForm(f=>({...f,location:e.target.value}))} />
        <button className="w-full py-3 bg-[#007bff] text-[#ffffff] rounded">Post</button>
      </form>
    </div>
  );
}