// src/components/layout/DashboardLayout.jsx
import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUI } from '../../context/UIContext';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useUI();

  const role = user?.role;

  const studentLinks = [
    { to: '/student', label: 'Dashboard' },
    { to: '/student/profile', label: 'Profile' },
    { to: '/student/certifications', label: 'Certifications' },
    { to: '/student/resume-builder', label: 'Resume Builder' },
  ];

  const companyLinks = [
    { to: '/company', label: 'Dashboard' },
    { to: '/company/profile', label: 'Profile' },
    { to: '/company/post-internship', label: 'Post Internship' },
    { to: '/company/internships', label: 'My Internships' },
    { to: '/company/applications', label: 'Applications' },
  ];

  const adminLinks = [
    { to: '/admin', label: 'Dashboard' },
    { to: '/admin/students', label: 'Manage Students' },
    { to: '/admin/companies', label: 'Manage Companies' },
    { to: '/admin/internships', label: 'Manage Internships' },
    { to: '/admin/applicants', label: 'Applicant Details' },
    { to: '/admin/reports', label: 'Reports' },
    { to: '/admin/layout-editor', label: 'Layout Editor' },
    { to: '/admin/export-applications', label: 'Export Apply Forms' },
  ];

  let links = [];
  if (role === 'student') links = studentLinks;
  if (role === 'company') links = companyLinks;
  if (role === 'admin') links = adminLinks;

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <h3 style={{ marginTop: 0 }}>Hi, {user?.name}</h3>
        <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Role: {role}</p>

        <div style={{ margin: '1rem 0' }}>
          <button className="btn-outline" onClick={toggleDarkMode}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <nav>
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                fontWeight: isActive ? '600' : '400',
                textDecoration: isActive ? 'underline' : 'none',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={logout}
          style={{
            marginTop: '2rem',
            background: 'transparent',
            border: '1px solid #fff',
            borderRadius: '999px',
            padding: '0.4rem 0.9rem',
            color: '#fff',
            fontSize: '0.85rem',
          }}
        >
          Logout
        </button>
      </aside>

      <section className="dashboard-main">
        <Outlet />
      </section>
    </div>
  );
}