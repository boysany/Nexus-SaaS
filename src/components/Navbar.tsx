import React, { useState } from 'react';
import { ICONS } from '../constants';
import { useAuth } from '../AuthContext';
import { useTheme } from '../ThemeContext';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC<{ onMenuClick?: () => void }> = ({ onMenuClick }) => {
  const { logout, profile } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: 'New Project Created', time: '2 mins ago', icon: ICONS.Briefcase, color: 'text-indigo-600' },
    { id: 2, title: 'Lead Status Updated', time: '1 hour ago', icon: ICONS.UserCheck, color: 'text-emerald-600' },
    { id: 3, title: 'Invoice Paid', time: '3 hours ago', icon: ICONS.DollarSign, color: 'text-rose-600' },
  ];

  return (
    <header className="h-16 lg:h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg"
        >
          <ICONS.Menu size={20} />
        </button>
        
        <div className="hidden md:flex items-center gap-4 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl w-64 lg:w-96">
          <ICONS.Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search for anything..." 
            className="bg-transparent border-none outline-none text-sm text-slate-600 dark:text-slate-300 w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 lg:gap-6">
        <div className="flex items-center gap-1 lg:gap-2">
          <button className="md:hidden p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
            <ICONS.Search size={20} />
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors relative"
            >
              <ICONS.Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setShowNotifications(false)} 
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-72 lg:w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 z-20 overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                      <h4 className="font-bold text-slate-900 dark:text-white">Notifications</h4>
                      <span className="text-xs text-indigo-600 font-bold cursor-pointer">Mark all as read</span>
                    </div>
                    <div className="max-h-80 overflow-y-auto no-scrollbar">
                      {notifications.map((notif) => (
                        <div key={notif.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors flex gap-3 cursor-pointer">
                          <div className={`p-2 rounded-lg bg-slate-100 dark:bg-slate-700 ${notif.color}`}>
                            <notif.icon size={16} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{notif.title}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{notif.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 text-center border-t border-slate-100 dark:border-slate-700">
                      <button className="text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors">
                        View all notifications
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={toggleTheme}
            className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            {isDarkMode ? <ICONS.Sun size={20} /> : <ICONS.Moon size={20} />}
          </button>
        </div>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800"></div>

        <button 
          onClick={logout}
          className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-rose-600 transition-colors font-medium text-sm"
        >
          <ICONS.LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};
