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
    <aside className="sidebar fixed left-6 top-6 bottom-6 w-64 hidden lg:flex flex-col z-40 rounded-3xl overflow-hidden shadow-2xl border border-white/5">
      {/* Logo */}
      <div className="p-8 pb-6 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-700 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/30 ring-2 ring-indigo-500/20">
            S
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight leading-tight">StudentOS</h1>
            <p className="text-[10px] text-indigo-300/40 uppercase font-bold tracking-widest">Intelligence Platform</p>
          </div>
        </div>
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
      <div className="p-6 mt-auto border-t border-white/5 space-y-4">
        <div className="glass-card p-4 bg-white/5 border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
              {user?.fullName?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-white truncate uppercase tracking-tighter">{user?.fullName}</p>
              <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">{user?.role}</p>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
            <ThemeToggle />
            <button onClick={handleLogout} className="p-2 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all">
              <HiOutlineLogout className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
