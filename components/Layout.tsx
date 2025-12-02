import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Car, PlusCircle, Settings } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center w-full h-full text-xs font-medium transition-colors ${
      isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-700'
    }`;

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-10 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
             <Car className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-bold text-slate-800 tracking-tight">FlipTrack</h1>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 pb-24 max-w-5xl mx-auto w-full">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 h-16 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
        <div className="flex justify-around items-center h-full max-w-5xl mx-auto">
          <NavLink to="/" className={navClass}>
            <LayoutDashboard className="w-6 h-6 mb-1" />
            Dashboard
          </NavLink>
          <NavLink to="/inventory" className={navClass}>
            <Car className="w-6 h-6 mb-1" />
            Inventory
          </NavLink>
          <NavLink to="/add" className="flex flex-col items-center justify-center -mt-6">
            <div className="bg-blue-600 rounded-full p-3 shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors">
              <PlusCircle className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs font-medium text-slate-500 mt-1">Add Car</span>
          </NavLink>
          <NavLink to="/settings" className={navClass}>
            <Settings className="w-6 h-6 mb-1" />
            Settings
          </NavLink>
        </div>
      </nav>
    </div>
  );
};
