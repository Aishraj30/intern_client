import React, { useState } from "react";
import { resetPasswordApi } from "../../api/authApi.js";
import { useUI } from "../../context/UIContext.jsx";
import { useNavigate } from "react-router-dom";

export default function ResetPasswordPage() {
  const { setLoading } = useUI();
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resetPasswordApi(token, password);
      setMsg("Password reset successful.");
      setTimeout(()=>navigate("/login"),1200);
    } catch {
      setMsg("Reset failed.");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] dark:bg-[#212529]">
      <div className="w-full max-w-md bg-[#ffffff] dark:bg-[#007bff] p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-[#007bff] dark:text-[#ffc107] text-center mb-6">Reset Password</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={token} onChange={e=>setToken(e.target.value)} required placeholder="Reset token" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <input value={password} onChange={e=>setPassword(e.target.value)} required type="password" placeholder="New password" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <button className="w-full py-3 bg-[#007bff] text-[#ffffff] rounded-lg">Reset</button>
        </form>
        {msg && <div className="mt-4 p-3 bg-[#f3f4f6] rounded">{msg}</div>}
      </div>
    </div>
  );
}