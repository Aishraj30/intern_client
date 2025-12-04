import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../../api/authApi.js";
import { useUI } from "../../context/UIContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function LoginPage() {
  const { setLoading } = useUI();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      const data = await loginApi(email, password);
      login(data);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF7DB] dark:bg-[#212529]">
        <div className="w-full max-w-md bg-[#ffffff] dark:bg-[#0C2A55] p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-[#0C2A55] dark:text-[#ffc107] text-center mb-6">Login</h2>

        {error && <div className="mb-4 p-3 bg-[#fee2e2] text-[#b91c1c] rounded">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} required type="email" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          </div>

          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input value={password} onChange={(e)=>setPassword(e.target.value)} required type="password" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          </div>

          <button className="w-full py-3 bg-[#0C2A55] text-[#ffffff] rounded-lg">Login</button>
        </form>

        <div className="text-center mt-4">
          <a href="/forgot-password" className="text-[#007bff]">Forgot password?</a>
        </div>
      </div>
    </div>
  );
}