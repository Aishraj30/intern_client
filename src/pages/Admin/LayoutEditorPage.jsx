import React, { useState, useEffect } from "react";

const KEY = "home_layout";
export default function LayoutEditorPage(){
  const [settings, setSettings] = useState({ heroTitle:"Launch Your Career", heroSub:"Work-based learning", showPrograms:true, showNotifications:true });

  useEffect(()=> {
    const raw = localStorage.getItem(KEY);
    if (raw) setSettings(JSON.parse(raw));
  },[]);

  const save = ()=> { localStorage.setItem(KEY, JSON.stringify(settings)); alert("Saved locally."); };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#007bff] mb-4">Layout Editor</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow">
          <label className="block mb-2">Hero Title<input value={settings.heroTitle} onChange={e=>setSettings(s=>({...s,heroTitle:e.target.value}))} className="w-full p-2 border rounded" /></label>
          <label className="block mb-2">Hero Subtitle<textarea value={settings.heroSub} onChange={e=>setSettings(s=>({...s,heroSub:e.target.value}))} className="w-full p-2 border rounded" /></label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={settings.showPrograms} onChange={e=>setSettings(s=>({...s,showPrograms:e.target.checked}))} /> Show Programs</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={settings.showNotifications} onChange={e=>setSettings(s=>({...s,showNotifications:e.target.checked}))} /> Show Notifications</label>
          <button onClick={save} className="mt-3 px-4 py-2 bg-[#007bff] text-[#ffffff] rounded">Save</button>
        </div>
        <div className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow">
          <h3 className="font-semibold">Preview</h3>
          <div className="mt-3 p-3 border rounded bg-[#f8f9fa] dark:bg-[#212529]">
            <h2 className="text-xl font-bold">{settings.heroTitle}</h2>
            <p className="mt-2">{settings.heroSub}</p>
            {settings.showPrograms && <div className="mt-3 p-2 bg-[#ffffff] rounded">Programs</div>}
            {settings.showNotifications && <div className="mt-2 p-2 bg-[#ffffff] rounded">Notifications</div>}
          </div>
        </div>
      </div>
    </div>
  );
}