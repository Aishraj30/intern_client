import React from "react";
import { Link } from "react-router-dom";
import { useUI } from "../context/UIContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useUI();
  const { user, logout } = useAuth();

  return (
    <nav className="w-full bg-[#007bff] text-[#ffffff] px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">Internship Portal</Link>

        <div className="flex items-center gap-3">
          <button onClick={toggleDarkMode} className="px-3 py-1 rounded-full bg-[#ffc107] text-[#000000] font-medium">
            {darkMode ? "Light" : "Dark"}
          </button>

          {!user ? (
            <>
              <Link to="/login" className="px-3 py-2 bg-[#ffc107] text-[#000000] rounded font-semibold">Login</Link>
              <Link to="/register" className="px-3 py-2 border border-[#ffc107] rounded text-[#ffc107]">Register</Link>
            </>
          ) : (
            <>
              <Link 
  to={user.role === "student"
  ? "/student"
  : user.role === "company"
  ? "/company"
  : "/admin"}

  className="px-2 underline hover:text-primaryYellow"
>
  {user.name || user.companyName} ({user.role})
</Link>
              <button onClick={logout} className="px-3 py-2 bg-[#dc2626] rounded text-[#ffffff]">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}