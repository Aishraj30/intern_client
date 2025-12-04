import React, { useState } from "react";
import { loginApi } from "../../api/authApi.js";
import { useUI } from "../../context/UIContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function AdminLoginPage(){
  const { setLoading } = useUI();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await loginApi(email, password);
      if (data.role !== "admin") { alert("Not admin"); setLoading(false); return; }
      login(data);
      navigate("/admin");
    } catch { alert("Login failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0C2A55] dark:bg-[#212529]">
      <div className="w-full max-w-md bg-[#ffffff] dark:bg-[#007bff] p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-[#007bff] dark:text-[#ffc107] text-center mb-6">Admin Login</h2>
        <form onSubmit={submit} className="space-y-4">
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required placeholder="Password" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <button className="w-full py-3 bg-[#007bff] text-[#ffffff] rounded">Login</button>
        </form>
      </div>
    </div>
  );
}