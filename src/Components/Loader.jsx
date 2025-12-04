import React from "react";
import { useUI } from "../context/UIContext.jsx";

export default function Loader() {
  const { loading } = useUI();
  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded-full shadow-lg">
        <div className="w-10 h-10 border-4 border-t-[#007bff] border-[#e5e7eb] rounded-full animate-spin" />
      </div>
    </div>
  );
}