import React from 'react';
import { Search, Bell, Moon, Sun, UserCircle } from 'lucide-react';
import { useApp } from '../../store/AppContext';

const Header = () => {
  const { isDarkMode, toggleTheme } = useApp();

  return (
    <header className="h-20 glass border-b border-white/5 px-8 flex items-center justify-between sticky top-0 z-40">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
          </div>
          <input 
            type="text" 
            placeholder="Search analytics, customers, orders..."
            className="w-full bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white dark:border-slate-950"></span>
        </button>

        <div className="h-8 w-[1px] bg-black/5 dark:bg-white/5 mx-2"></div>

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-200">Admin</p>
            <p className="text-[10px] text-slate-500 font-medium">Standard License</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-white/10 p-0.5 overflow-hidden group-hover:border-indigo-500/50 transition-all">
            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
              <UserCircle size={28} className="text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
