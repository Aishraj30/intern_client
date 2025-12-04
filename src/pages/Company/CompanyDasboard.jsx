import { Link } from "react-router-dom";

export default function CompanyDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-[#007bff] mb-6">Company Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">

        <Link
          to="/company/profile"
          className="bg-white dark:bg-[#007bff] p-6 rounded shadow block hover:opacity-90 transition"
        >
          Company Profile
        </Link>

        <Link
          to="/company/post-internship"
          className="bg-white dark:bg-[#007bff] p-6 rounded shadow block hover:opacity-90 transition"
        >
          Post Internship
        </Link>

        <Link
          to="/company/internships"
          className="bg-white dark:bg-[#007bff] p-6 rounded shadow block hover:opacity-90 transition"
        >
          Your Internships
        </Link>

        {/* NEW BUTTON */}
      <Link
  to="/company/internships"
  className="bg-white dark:bg-[#007bff] p-6 rounded shadow block hover:opacity-90 transition text-center"
>
  View Applications
</Link>

      </div>
    </div>
  );
}
