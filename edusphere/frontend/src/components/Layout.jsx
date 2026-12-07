
import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, GraduationCap, ClipboardList,
  Brain, CalendarDays, MessageSquare, Bell, BarChart3,
  Shield, User, Settings, HelpCircle, LogOut, Menu, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Courses', path: '/courses', icon: BookOpen },
  { name: 'My Learning', path: '/my-learning', icon: GraduationCap },
  { name: 'Assignments', path: '/assignments', icon: ClipboardList },
  { name: 'Quizzes', path: '/quizzes', icon: Brain },
  { name: 'Planner', path: '/planner', icon: CalendarDays },
  { name: 'Forum', path: '/forum', icon: MessageSquare },
  { name: 'Notifications', path: '/notifications', icon: Bell },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  { name: 'Admin', path: '/admin', icon: Shield }
];

const accountItems = [
  { name: 'My Profile', path: '/profile', icon: User },
  { name: 'Settings', path: '/settings', icon: Settings },
  { name: 'Privacy & Security', path: '/privacy', icon: Shield },
  { name: 'Help & Support', path: '/help', icon: HelpCircle }
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  function handleLogout() {
    if (typeof auth.logout === 'function') {
      auth.logout();
    }
    navigate('/login');
  }

  function closeMobile() {
    setMobileOpen(false);
  }

  return (
    <div className="app-shell">
      <button
        className="mobile-menu"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X /> : <Menu />}
      </button>

      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">E</div>
          <span>EduSphere</span>
        </div>

        <div className="side-label">LEARNING</div>

        <nav className="side-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
                onClick={closeMobile}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="side-label account-label">ACCOUNT</div>

        <nav className="side-nav">
          {accountItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
                onClick={closeMobile}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item logout-item" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="crumb">Learning / EduSphere</div>
          <div className="top-actions">
            <div className="user-chip">
              <div className="mini-avatar">
                {auth.user?.name?.charAt(0) || 'U'}
              </div>
              <span>{auth.user?.name || 'Learner'}</span>
            </div>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
