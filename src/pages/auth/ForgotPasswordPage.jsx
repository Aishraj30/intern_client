import React, { useState } from "react";
import { forgotPasswordApi } from "../../api/authApi.js";
import { useUI } from "../../context/UIContext.jsx";

export default function ForgotPasswordPage() {
  const { setLoading } = useUI();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await forgotPasswordApi(email);
      setMsg(res.message || "If email exists, reset link sent.");
    } catch {
      setMsg("Error sending reset link.");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] dark:bg-[#212529]">
      <div className="w-full max-w-md bg-[#ffffff] dark:bg-[#007bff] p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-[#007bff] dark:text-[#ffc107] text-center mb-6">Forgot Password</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={email} onChange={e=>setEmail(e.target.value)} required type="email" placeholder="Email" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <button className="w-full py-3 bg-[#007bff] text-[#ffffff] rounded-lg">Send Reset Link</button>
        </form>
        {msg && <div className="mt-4 p-3 bg-[#f3f4f6] rounded">{msg}</div>}
      </div>
    </div>
  );
}