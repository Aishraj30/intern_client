import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerCompanyApi } from "../../api/authApi.js";
import { useUI } from "../../context/UIContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function CompanyRegisterPage() {
  const { setLoading } = useUI();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    companyName: "",
    email: "",
    password: ""
  });

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await registerCompanyApi(form);
      login(data.user);
      navigate("/company");
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] dark:bg-[#212529]">
      <div className="w-full max-w-md bg-[#ffffff] dark:bg-[#007bff] p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-[#007bff] dark:text-[#ffc107] text-center mb-6">
          Company Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            required
            placeholder="Company Name"
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]"
          />

          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            placeholder="Your Full Name"
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Email"
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]"
          />

          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded border dark:bg-[#212529] dark:text-[#ffffff]"
          />

          <button className="w-full py-3 bg-[#007bff] text-[#ffffff] rounded-lg">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
