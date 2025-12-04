import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerStudentApi } from "../../api/authApi.js";
import { useUI } from "../../context/UIContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function RegisterPage() {
  const { setLoading } = useUI();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm(p=>({...p,[e.target.name]: e.target.value}));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      const data = await registerStudentApi(form);
      login(data);
      navigate("/student", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] dark:bg-[#212529]">
      <div className="w-full max-w-md bg-[#ffffff] dark:bg-[#007bff] p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-[#007bff] dark:text-[#ffc107] text-center mb-6">Register (Student)</h2>

        {error && <div className="mb-4 p-3 bg-[#fee2e2] text-[#b91c1c] rounded">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" value={form.name} onChange={handleChange} required placeholder="Full name" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <input name="email" value={form.email} onChange={handleChange} required placeholder="Email" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <input name="password" value={form.password} onChange={handleChange} required type="password" placeholder="Password" className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]" />
          <button className="w-full py-3 bg-[#007bff] text-[#ffffff] rounded-lg">Create account</button>
        </form>
      </div>
    </div>
  );
}