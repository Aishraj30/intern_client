import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../../api/authApi.js";
import { useUI } from "../../context/UIContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function CompanyLoginPage() {
  const { setLoading } = useUI();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await loginApi(email, password);
      login(data);
      navigate("/company");
    } catch {
      // ignore
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] dark:bg-[#212529]">
      <div className="w-full max-w-md bg-[#ffffff] dark:bg-[#007bff] p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-[#007bff] dark:text-[#ffc107] text-center mb-6">Company Login</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={email} onChange={(e)=>setEmail(e.target.value)} required placeholder="Company email" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <input value={password} onChange={(e)=>setPassword(e.target.value)} required type="password" placeholder="Password" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <button className="w-full py-3 bg-[#007bff] text-[#ffffff] rounded-lg">Login</button>
        </form>
      </div>
    </div>
  );
}