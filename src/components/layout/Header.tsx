import React from 'react';
import { Bell, MessageSquare, Search, Menu } from 'lucide-react';

interface HeaderProps {
  toggleSidebar: () => void;
  sidebarCollapsed: boolean;
  pageTitle: string;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, sidebarCollapsed, pageTitle }) => {
  return (
    <header className={`bg-slate-800 border-b border-slate-700 fixed top-0 right-0 z-10 transition-all duration-300 ${
      sidebarCollapsed ? 'left-16' : 'left-64'
    }`}>
      <div className="h-16 px-4 flex items-center justify-between">
        <div className="flex items-center">
          <button 
            onClick={toggleSidebar}
            className="mr-4 text-slate-400 hover:text-white lg:hidden"
          >
            <Menu size={20} />
          </button>
          <h2 className="text-xl font-semibold text-white">{pageTitle}</h2>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Search..." 
              className="pl-10 pr-4 py-2 bg-slate-700 text-slate-200 rounded-md border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-48 lg:w-64"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
          </div>
          
          <button className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-full transition-colors">
            <Bell size={20} />
            <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 text-white text-xs flex items-center justify-center rounded-full">3</span>
          </button>
          
          <button className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-full transition-colors">
            <MessageSquare size={20} />
            <span className="absolute top-0 right-0 h-4 w-4 bg-blue-500 text-white text-xs flex items-center justify-center rounded-full">5</span>
          </button>

          <div className="relative">
            <button className="flex items-center space-x-2 focus:outline-none">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium">
                AD
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;