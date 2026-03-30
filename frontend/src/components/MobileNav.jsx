import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/useContextHooks';
import {
  HiOutlineHome, HiOutlineAcademicCap, HiOutlineClipboardList,
  HiOutlineChartBar, HiOutlineUsers, HiOutlineUserCircle,
  HiOutlineBookOpen, HiOutlineClipboardCheck
} from 'react-icons/hi';

const MobileNav = () => {
  const { isStudent, isFaculty } = useAuth();

  const studentLinks = [
    { to: '/dashboard', icon: HiOutlineHome, label: 'Home' },
    { to: '/student/attendance', icon: HiOutlineClipboardList, label: 'Attend' },
    { to: '/student/marks', icon: HiOutlineAcademicCap, label: 'Marks' },
    { to: '/student/profile', icon: HiOutlineUserCircle, label: 'Profile' },
  ];

  const facultyLinks = [
    { to: '/dashboard', icon: HiOutlineHome, label: 'Home' },
    { to: '/faculty/students', icon: HiOutlineUsers, label: 'Students' },
    { to: '/faculty/attendance', icon: HiOutlineClipboardCheck, label: 'Mark' },
    { to: '/faculty/marks', icon: HiOutlineBookOpen, label: 'Add Marks' },
  ];

  const adminLinks = [
    { to: '/dashboard', icon: HiOutlineHome, label: 'Home' },
    { to: '/admin/users', icon: HiOutlineUsers, label: 'Users' },
  ];

  const links = isStudent ? studentLinks : isFaculty ? facultyLinks : adminLinks;

  return (
    <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50">
      <div className="glass-card flex items-center justify-around p-2 shadow-2xl border-white/10">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 
              `flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                isActive 
                ? 'text-indigo-400 bg-indigo-500/10' 
                : 'text-slate-400 hover:text-slate-200'
              }`
            }
          >
            <link.icon className="w-6 h-6" />
            <span className="text-[10px] font-medium">{link.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default MobileNav;
