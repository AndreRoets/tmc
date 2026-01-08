import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronDown, ChevronRight, Command } from 'lucide-react';
import { NAV_ITEMS, APP_NAME } from '../../constants';
import { NavItem } from '../../types';

const NavItemComponent: React.FC<{ item: NavItem; depth?: number }> = ({ item, depth = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;
  const Icon = item.icon;

  if (hasChildren) {
    return (
      <div className="mb-1">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors ${
            isOpen ? 'text-indigo-400 bg-slate-800' : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
          style={{ paddingLeft: `${depth * 12 + 12}px` }}
        >
          <div className="flex items-center">
            {Icon && <Icon className="mr-3 h-5 w-5 flex-shrink-0" />}
            <span>{item.label}</span>
          </div>
          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
        {isOpen && (
          <div className="mt-1 space-y-1">
            {item.children!.map((child) => (
              <NavItemComponent key={child.id} item={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <NavLink
      to={item.path || '#'}
      className={({ isActive }) =>
        `group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors mb-1 ${
          isActive
            ? 'bg-indigo-600 text-white'
            : 'text-slate-400 hover:text-white hover:bg-slate-800'
        }`
      }
      style={{ paddingLeft: `${depth * 12 + 12}px` }}
    >
      {Icon && <Icon className="mr-3 h-5 w-5 flex-shrink-0" />}
      {item.label}
    </NavLink>
  );
};

export const Sidebar: React.FC<{ mobile?: boolean; onClose?: () => void }> = ({ mobile, onClose }) => {
  return (
    <div className={`flex flex-col w-64 bg-slate-900 border-r border-slate-800 h-full ${mobile ? '' : 'hidden md:flex'}`}>
      <div className="flex items-center h-16 flex-shrink-0 px-4 bg-slate-900 border-b border-slate-800 justify-between">
        <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
            <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Command className="h-5 w-5 text-white" />
            </div>
          {APP_NAME}
        </div>
        {mobile && (
           <button onClick={onClose} className="text-slate-400 hover:text-white md:hidden">
             <ChevronRight className="h-6 w-6 rotate-180" />
           </button>
        )}
      </div>
      <div className="flex-1 flex flex-col pt-5 pb-4 px-2 overflow-y-auto">
        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavItemComponent key={item.id} item={item} />
          ))}
        </nav>
      </div>
      <div className="flex-shrink-0 flex border-t border-slate-800 p-4">
        <div className="flex items-center w-full">
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            JD
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs font-medium text-slate-400">Principal Agent</p>
          </div>
        </div>
      </div>
    </div>
  );
};