// src/pages/Auth/RegisterStudentPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerStudentApi } from "../../api/authApi";
import { useUI } from "../../context/UIContext";
import { useAuth } from "../../context/AuthContext";

export default function RegisterStudentPage() {
  const { setLoading } = useUI();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email.includes("@")) {
      return setError("Please enter a valid email address.");
    }

    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }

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
    <div className="min-h-screen flex justify-center items-center bg-[#e5e7eb] dark:bg-[#212529] px-4">

      <div className="w-full max-w-md bg-[#ffffff] dark:bg-[#007bff] p-8 rounded-2xl shadow-lg border border-[#e5e7eb] dark:border-[#ffc107]/30">

        <h2 className="text-3xl font-bold text-center text-[#007bff] dark:text-[#ffc107] mb-8">
          Student Registration
        </h2>

        {error && (
          <div className="mb-5 p-3 bg-[#fee2e2] border border-red-400 text-[#b91c1c] rounded-lg text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Name */}
          <div>
            <label className="block mb-1 font-medium dark:text-[#ffffff]">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
              className="w-full p-3 rounded-lg border border-[#d1d5db] 
              bg-[#ffffff] text-[#000000] dark:bg-[#212529] dark:text-[#ffffff] dark:border-[#ffc107]/40
              outline-none focus:ring-2 focus:ring-[#007bff]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium dark:text-[#ffffff]">Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="example@email.com"
              className="w-full p-3 rounded-lg border border-[#d1d5db] 
              bg-[#ffffff] text-[#000000] dark:bg-[#212529] dark:text-[#ffffff] dark:border-[#ffc107]/40
              outline-none focus:ring-2 focus:ring-[#007bff]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium dark:text-[#ffffff]">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
              placeholder="Minimum 6 characters"
              className="w-full p-3 rounded-lg border border-[#d1d5db] 
              bg-[#ffffff] text-[#000000] dark:bg-[#212529] dark:text-[#ffffff] dark:border-[#ffc107]/40
              outline-none focus:ring-2 focus:ring-[#007bff]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#007bff] dark:bg-[#ffc107] text-[#ffffff] dark:text-[#000000] 
            py-3 rounded-xl font-semibold text-lg hover:bg-[#1e3a8a] dark:hover:bg-[#fde047] transition"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center dark:text-[#ffffff]">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-[#007bff] dark:text-[#ffc107] font-semibold hover:underline"
          >
            Login instead
          </a>
        </p>
      </div>
    </div>
  );
}