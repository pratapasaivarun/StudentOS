import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useContextHooks';
import ThemeToggle from './ThemeToggle';
import {
  HiOutlineHome, HiOutlineAcademicCap, HiOutlineClipboardList,
  HiOutlineChartBar, HiOutlineLightBulb, HiOutlineClock,
  HiOutlineFlag, HiOutlineUserCircle, HiOutlineUsers,
  HiOutlineCog, HiOutlineLogout, HiOutlineBookOpen,
  HiOutlineClipboardCheck, HiOutlineChatAlt2
} from 'react-icons/hi';

const Sidebar = () => {
  const { user, logout, isStudent, isFaculty } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const studentLinks = [
    { to: '/dashboard', icon: HiOutlineHome, label: 'Dashboard' },
    { to: '/student/profile', icon: HiOutlineUserCircle, label: 'My Profile' },
    { to: '/student/health-score', icon: HiOutlineChartBar, label: 'Health Score' },
    { to: '/student/insights', icon: HiOutlineLightBulb, label: 'Smart Insights' },
    { to: '/student/attendance', icon: HiOutlineClipboardList, label: 'Attendance' },
    { to: '/student/marks', icon: HiOutlineAcademicCap, label: 'Marks' },
    { to: '/student/remarks', icon: HiOutlineChatAlt2, label: 'Remarks' },
    { to: '/student/timeline', icon: HiOutlineClock, label: 'Timeline' },
    { to: '/student/goals', icon: HiOutlineFlag, label: 'Goals' },
  ];

  const facultyLinks = [
    { to: '/dashboard', icon: HiOutlineHome, label: 'Dashboard' },
    { to: '/faculty/students', icon: HiOutlineUsers, label: 'Students' },
    { to: '/faculty/attendance', icon: HiOutlineClipboardCheck, label: 'Mark Attendance' },
    { to: '/faculty/marks', icon: HiOutlineBookOpen, label: 'Add Marks' },
    { to: '/faculty/remarks', icon: HiOutlineChatAlt2, label: 'Add Remarks' },
  ];

  const adminLinks = [
    { to: '/dashboard', icon: HiOutlineHome, label: 'Dashboard' },
    { to: '/admin/users', icon: HiOutlineUsers, label: 'Manage Users' },
    { to: '/admin/settings', icon: HiOutlineCog, label: 'Settings' },
  ];

  const links = isStudent ? studentLinks : isFaculty ? facultyLinks : adminLinks;

  return (
    <aside className="sidebar fixed left-0 top-0 h-screen w-64 flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-indigo-500/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/30">
            S
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">StudentOS</h1>
            <p className="text-xs text-indigo-300/60">Intelligence Platform</p>
          </div>
        </div>
        <ThemeToggle />
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <div className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <link.icon className="w-5 h-5" />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* User info & Logout */}
      <div className="p-4 border-t border-indigo-500/10">
        <div className="flex items-center gap-3 mb-3 px-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.fullName}</p>
            <p className="text-xs text-indigo-300/60">{user?.role}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="sidebar-link w-full text-red-400 hover:bg-red-500/10 hover:text-red-300">
          <HiOutlineLogout className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
