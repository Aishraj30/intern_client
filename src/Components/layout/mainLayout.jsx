import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa] dark:bg-[#212529] transition">
      <Navbar />

      <main className="flex-1 px-4 md:px-10 py-6">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}