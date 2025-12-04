import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#007bff] text-[#ffffff] py-10 mt-10 rounded-t-2xl shadow-inner">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Column 1 */}
        <div>
          <h2 className="text-xl font-bold mb-4">Internship Portal</h2>
          <p className="opacity-80">
            Connecting students with companies through real work-based learning.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 opacity-90">
            <li><Link to="/login" className="hover:text-[#ffc107]">Login</Link></li>
            <li><Link to="/register/student" className="hover:text-[#ffc107]">Student Register</Link></li>
            <li><Link to="/register/company" className="hover:text-[#ffc107]">Company Register</Link></li>
            <li><Link to="/admin/login" className="hover:text-[#ffc107]">Admin Login</Link></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="opacity-90">Email: support@internportal.com</p>
          <p className="opacity-90 mt-1">Phone: +91 98765 43210</p>
          <p className="opacity-60 text-sm mt-3">
            © {new Date().getFullYear()} Internship Portal. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}