import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingCart, 
  Package, 
  BarChart3, 
  Settings, 
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Box
} from 'lucide-react';
import { useApp } from '../../store/AppContext';

const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar } = useApp();

  return (
    <aside className={`fixed top-0 left-0 h-screen glass border-r border-black/5 dark:border-white/5 transition-all duration-300 z-50 flex flex-col ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
      {/* Logo Section */}
      <div className="h-20 flex items-center px-6">
        <div className={`flex items-center gap-3 transition-all duration-300 ${sidebarCollapsed ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}>
          <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-500/30">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight whitespace-nowrap">ClassicModels</span>
        </div>
        {sidebarCollapsed && (
          <div className="absolute left-1/2 -translate-x-1/2 p-2 bg-indigo-600 rounded-lg shadow-lg">
             <Box size={20} className="text-white" />
          </div>
        )}
      </div>

      {/* Toggler */}
      <button 
        onClick={toggleSidebar}
        className="absolute -right-3 top-24 w-6 h-6 bg-white dark:bg-slate-900 border border-black/10 dark:border-white/10 rounded-full flex items-center justify-center text-slate-400 hover:text-indigo-600 dark:hover:text-white transition-all shadow-md"
      >
        {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Nav Items */}
      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
        <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" collapsed={sidebarCollapsed} />
        <NavItem to="/customers" icon={<Users size={20} />} label="Customers" collapsed={sidebarCollapsed} />
        <NavItem to="/orders" icon={<ShoppingCart size={20} />} label="Orders" collapsed={sidebarCollapsed} />
        <NavItem to="/products" icon={<Package size={20} />} label="Products" collapsed={sidebarCollapsed} />
        <NavItem to="/analytics" icon={<BarChart3 size={20} />} label="Analytics" collapsed={sidebarCollapsed} />
        <div className="pt-4 mt-4 border-t border-black/5 dark:border-white/5">
           <NavItem to="/settings" icon={<Settings size={20} />} label="Settings" collapsed={sidebarCollapsed} />
        </div>
      </nav>

      {/* Footer Profile Mini */}
      <div className="p-4 border-t border-black/5 dark:border-white/5">
        <div className={`glass p-3 rounded-xl flex items-center gap-3 transition-all ${sidebarCollapsed ? 'justify-center' : ''}`}>
           <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
             <span className="text-xs font-bold text-indigo-400">AD</span>
           </div>
           {!sidebarCollapsed && (
             <div className="overflow-hidden">
               <p className="text-xs font-semibold truncate">Admin User</p>
               <p className="text-[10px] text-slate-500 truncate">admin@classicmodels.pro</p>
             </div>
           )}
        </div>
      </div>
    </aside>
  );
};

const NavItem = ({ to, icon, label, collapsed }) => (
  <NavLink
    to={to}
    className={({ isActive }) => 
      `nav-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-0' : ''}`
    }
  >
    <div className="flex-shrink-0">{icon}</div>
    {!collapsed && <span className="font-medium text-sm transition-opacity duration-300">{label}</span>}
  </NavLink>
);

export default Sidebar;
