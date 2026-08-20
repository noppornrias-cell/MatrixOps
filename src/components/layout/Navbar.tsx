import React, { useState, useEffect } from 'react';
import {
  Activity,
  Bell,
  Search,
  Lock,
  PhoneCall,
  Sun,
  Moon,
  ChevronDown,
  Clock,
  Sparkles
} from 'lucide-react';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  activeModule: string;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  lockedEnvCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommandPalette,
  isDarkMode,
  onToggleTheme,
  lockedEnvCount
}) => {
  const [currentTimeBangkok, setCurrentTimeBangkok] = useState('');
  const [currentTimeUtc, setCurrentTimeUtc] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const bkk = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Bangkok',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now);

      const utc = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'UTC',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now);

      setCurrentTimeBangkok(bkk);
      setCurrentTimeUtc(utc);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-800 transition-colors">
      <div className="px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Left: Brand Identity & Active Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 shadow-lg shadow-cyan-500/20 text-white font-black tracking-wider">
              <Activity className="w-5 h-5 animate-pulse text-white" />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                  MatrixOps
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  Command v2.4
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                IT Operations & Project Management Hub
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 ml-4 pl-4 border-l border-slate-800 text-xs">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-semibold">All Systems Operational</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400 bg-slate-800/60 px-2 py-1 rounded-full border border-slate-700/50">
              <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
              <span>On-Call: <strong className="text-slate-200">Somchai P. (SRE)</strong></span>
            </div>
          </div>
        </div>

        {/* Center: Command Palette Trigger */}
        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <button
            onClick={onOpenCommandPalette}
            className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 hover:border-cyan-500/40 text-slate-400 hover:text-slate-200 transition-all text-xs shadow-inner"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span>Quick Search across Servers, APIs, SOPs...</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-900 border border-slate-700 text-slate-300">
                ⌘K
              </kbd>
            </div>
          </button>
        </div>

        {/* Right: Dual Clocks, Badges, Theme, Notifications */}
        <div className="flex items-center gap-2.5">
          {/* Dual Clocks: Bangkok & UTC */}
          <div className="hidden xl:flex items-center gap-3 bg-slate-900 border border-slate-800/80 px-3 py-1 rounded-xl text-xs font-mono">
            <div className="flex items-center gap-1.5 text-cyan-300">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-slate-400 font-sans text-[11px]">BKK (ICT):</span>
              <span className="font-semibold">{currentTimeBangkok || '19:20:19'}</span>
            </div>
            <span className="text-slate-700">|</span>
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="text-slate-500 font-sans text-[11px]">UTC:</span>
              <span>{currentTimeUtc || '12:20:19'}</span>
            </div>
          </div>

          {/* Environment Locker Badge */}
          {lockedEnvCount > 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium animate-pulse">
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{lockedEnvCount} Env Locked</span>
            </div>
          )}

          {/* Mobile search icon */}
          <button
            onClick={onOpenCommandPalette}
            className="md:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            title="Search (Cmd+K)"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Theme Switcher */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 text-slate-300 hover:text-white transition-colors"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 text-slate-300 hover:text-white transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 ring-2 ring-slate-900" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-4 z-50 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm font-semibold text-white">Live Operations Feed</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">
                    3 New
                  </span>
                </div>

                <div className="space-y-3 mt-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span className="font-semibold text-cyan-300">Deployment #1842 Succeeded</span>
                      <span>5m ago</span>
                    </div>
                    <p className="text-slate-300">DB partition script executed with 0 downtime on Aurora PG.</p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/30">
                    <div className="flex items-center justify-between text-amber-400 mb-1">
                      <span className="font-semibold">SSL Expiry Alert</span>
                      <span>1h ago</span>
                    </div>
                    <p className="text-slate-300">Partner SCB Webhook key expires in 8 days. Action required.</p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span className="font-semibold text-emerald-300">MoM Sign-off Completed</span>
                      <span>3h ago</span>
                    </div>
                    <p className="text-slate-300">Sprint 44 Cutover Protocol approved by Tech Lead & QA.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Capsule */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
              alt="Somchai Prasert"
              className="w-8 h-8 rounded-xl object-cover ring-1 ring-cyan-500/40"
            />
            <div className="hidden md:block text-left">
              <div className="text-xs font-semibold text-slate-200 leading-none">
                Somchai P.
              </div>
              <div className="text-[10px] text-cyan-400 font-mono mt-0.5 leading-none">
                Tech Lead / SRE
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden md:block" />
          </div>
        </div>
      </div>
    </header>
  );
};
