import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Phone, 
  Users, 
  UserCircle, 
  BarChart3, 
  Settings, 
  Brain, 
  ListChecks,
  HelpCircle,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, toggleSidebar }) => {
  const navItems = [
    { to: "/", icon: <LayoutDashboard size={20} />, label: "Dashboard" },
    { to: "/calls", icon: <Phone size={20} />, label: "Call Management" },
    { to: "/agents", icon: <Users size={20} />, label: "Agents" },
    { to: "/customers", icon: <UserCircle size={20} />, label: "Customers" },
    { to: "/analytics", icon: <BarChart3 size={20} />, label: "Analytics" },
    { to: "/ai", icon: <Brain size={20} />, label: "AI Insights" },
    { to: "/queues", icon: <ListChecks size={20} />, label: "Queues" },
    { to: "/settings", icon: <Settings size={20} />, label: "Settings" },
  ];

  return (
    <aside 
      className={`bg-slate-800 h-screen flex flex-col transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      } fixed left-0 top-0 z-10 shadow-lg`}
    >
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-700">
        {!collapsed && (
          <h1 className="text-xl font-semibold text-white">CallCenter<span className="text-blue-500">OS</span></h1>
        )}
        <button 
          onClick={toggleSidebar} 
          className="text-slate-400 hover:text-white transition-colors"
        >
          {collapsed ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          )}
        </button>
      </div>

      <nav className="flex-1 px-2 py-4 overflow-y-auto">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink 
                to={item.to} 
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-md transition-colors ${
                    isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`
                }
                end={item.to === "/"}
              >
                {item.icon}
                {!collapsed && <span className="ml-3">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center">
          <div className="rounded-full bg-slate-700 h-8 w-8 flex items-center justify-center text-blue-500">
            <UserCircle size={20} />
          </div>
          {!collapsed && (
            <div className="ml-3">
              <p className="text-sm font-medium text-white">Admin User</p>
              <p className="text-xs text-slate-400">admin@callcenteros.com</p>
            </div>
          )}
        </div>
        <div className="mt-4 flex space-x-2">
          <button className="flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
            <HelpCircle size={16} />
            {!collapsed && <span className="ml-2 text-xs">Help</span>}
          </button>
          <button className="flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
            <LogOut size={16} />
            {!collapsed && <span className="ml-2 text-xs">Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;