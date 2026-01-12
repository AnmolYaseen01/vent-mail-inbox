
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Inbox, Flame, Info, LogOut, User as UserIcon } from 'lucide-react';
import { TARGETS } from '../constants';
import { Letter, User } from '../types';

interface SidebarProps {
  letters: Letter[];
  currentUser?: User;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ letters, currentUser, onLogout }) => {
  const navigate = useNavigate();
  
  const getCount = (target?: string) => {
    if (!target) return letters.length;
    return letters.filter(l => l.target === target).length;
  };

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  return (
    <aside className="w-64 bg-black flex flex-col shrink-0 border-r border-gray-800">
      <div className="p-6">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Mailboxes</div>
        <nav className="space-y-1">
          <NavLink 
            to="/inbox" 
            className={({ isActive }) => `flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${isActive ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-900'}`}
          >
            <div className="flex items-center gap-3">
              <Inbox className="w-4 h-4" />
              <span>All Vents</span>
            </div>
            <span className="text-xs bg-gray-900 px-1.5 py-0.5 rounded text-gray-500">{getCount()}</span>
          </NavLink>
        </nav>
      </div>

      <div className="px-6 py-4 flex-1 overflow-y-auto">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Targeted Inboxes</div>
        <nav className="space-y-1">
          {TARGETS.map(target => (
            <NavLink 
              key={target.id}
              to={`/category/${encodeURIComponent(target.id)}`}
              className={({ isActive }) => `flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${isActive ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-900'}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{target.icon}</span>
                <span className="truncate">{target.label}</span>
              </div>
              <span className="text-xs bg-gray-900 px-1.5 py-0.5 rounded text-gray-500">{getCount(target.id)}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-gray-900 space-y-4">
        {currentUser && (
          <div className="bg-gray-900/40 rounded-xl p-3 border border-gray-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-red-900/30 flex items-center justify-center border border-red-900/20">
                <UserIcon className="w-4 h-4 text-red-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{currentUser.username}</p>
                <p className="text-[10px] text-gray-600 uppercase tracking-tighter">Verified Void Dweller</p>
              </div>
            </div>
            <button 
              onClick={handleLogoutClick}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs text-gray-500 hover:text-white hover:bg-red-900/20 rounded-lg transition-all border border-transparent hover:border-red-900/30"
            >
              <LogOut className="w-3 h-3" />
              Sign Out
            </button>
          </div>
        )}

        <div className="flex items-center gap-3 p-3 bg-red-950/5 border border-red-900/10 rounded-lg text-[10px] text-red-400/60 leading-tight">
          <Info className="w-3 h-3 shrink-0" />
          <p>Local vault active. Your vents are safe and tied to your alias.</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
