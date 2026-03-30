import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import AIChatWidget from './AIChatWidget';
import ThemeToggle from './ThemeToggle';

const Layout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-sidebar-bg backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">S</div>
          <span className="font-bold text-white tracking-tight">StudentOS</span>
        </div>
        <ThemeToggle />
      </header>

      <Sidebar />
      
      <main className="flex-1 lg:ml-80 p-6 lg:p-10 pt-24 lg:pt-10 mb-20 lg:mb-0">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      <MobileNav />
      <AIChatWidget />
    </div>
  );
};

export default Layout;
