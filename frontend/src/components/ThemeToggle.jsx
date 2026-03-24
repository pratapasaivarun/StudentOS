import React from 'react';
import { useTheme } from '../context/useContextHooks';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 transition-all duration-300 flex items-center justify-center border border-indigo-500/10 hover:border-indigo-500/30 shadow-lg shadow-indigo-500/5 group"
      aria-label="Toggle Theme"
    >
      <div className="relative w-6 h-6 overflow-hidden">
        <HiOutlineSun 
          className={`w-6 h-6 absolute transition-all duration-500 ease-out ${
            theme === 'dark' ? 'translate-y-0 opacity-100 rotate-0' : '-translate-y-10 opacity-0 -rotate-90'
          }`} 
        />
        <HiOutlineMoon 
          className={`w-6 h-6 absolute transition-all duration-500 ease-out ${
            theme === 'light' ? 'translate-y-0 opacity-100 rotate-0' : 'translate-y-10 opacity-0 rotate-90'
          }`} 
        />
      </div>
    </button>
  );
};

export default ThemeToggle;
