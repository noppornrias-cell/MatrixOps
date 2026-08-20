import React from 'react';
import {
  CalendarDays,
  FolderKanban,
  Network,
  TerminalSquare,
  ShieldCheck,
  Cpu,
  Server,
  Zap,
  Activity
} from 'lucide-react';

interface SidebarProps {
  activeModule: string;
  onSelectModule: (moduleId: string) => void;
  badgeCounts: {
    blockedTasks: number;
    expiringSecrets: number;
    lockedEnvs: number;
    pendingDocs: number;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
  badgeCounts
}) => {
  const navItems = [
    {
      id: 'capacity',
      label: 'Team Capacity & Calendar',
      sublabel: 'Thailand Holidays & Net Manpower',
      icon: CalendarDays,
      badge: null,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'projects',
      label: 'Project 360° Hub',
      sublabel: 'PROJ-LOYALTY & Cross-Team RACI',
      icon: FolderKanban,
      badge: badgeCounts.blockedTasks > 0 ? `${badgeCounts.blockedTasks} Blocker` : null,
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      color: 'from-cyan-500 to-teal-500'
    },
    {
      id: 'architecture',
      label: 'Architecture & Infra',
      sublabel: 'Servers, Ledger & Env Locker',
      icon: Network,
      badge: badgeCounts.lockedEnvs > 0 ? `${badgeCounts.lockedEnvs} Locked` : null,
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      id: 'operations',
      label: 'Operations & SRE',
      sublabel: 'CI/CD, Living SOPs & Secrets',
      icon: TerminalSquare,
      badge: badgeCounts.expiringSecrets > 0 ? `${badgeCounts.expiringSecrets} Expir` : null,
      badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
      color: 'from-emerald-500 to-cyan-500'
    },
    {
      id: 'governance',
      label: 'Governance & ITIL',
      sublabel: 'Time-Travel RCA & 5W1H Logs',
      icon: ShieldCheck,
      badge: null,
      color: 'from-amber-500 to-orange-500'
    }
  ];

  return (
    <aside className="w-64 bg-slate-900/60 border-r border-slate-800 shrink-0 hidden md:flex flex-col justify-between p-3.5 transition-colors">
      <div className="space-y-6">
        <div>
          <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Core Modules
          </div>
          <nav className="mt-2 space-y-1.5">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectModule(item.id)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-slate-800 to-slate-800/90 text-white font-semibold shadow-md border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-lg transition-transform group-hover:scale-105 ${
                        isActive
                          ? 'bg-cyan-500/20 text-cyan-400'
                          : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <div className="text-xs font-semibold leading-tight truncate">
                        {item.label}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate mt-0.5 font-normal">
                        {item.sublabel}
                      </div>
                    </div>
                  </div>

                  {item.badge && (
                    <span
                      className={`px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded border ${
                        item.badgeColor || 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Live Cluster Quick Gauge */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800/50 to-slate-900 border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-300 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              BKK Region Load
            </span>
            <span className="text-[11px] font-mono text-cyan-400 font-bold">42% Avg</span>
          </div>

          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1.5 rounded-full"
              style={{ width: '42%' }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 pt-1 border-t border-slate-800/60 font-mono">
            <div className="flex items-center gap-1">
              <Server className="w-3 h-3 text-slate-400" />
              <span>5/5 Nodes Up</span>
            </div>
            <div className="flex items-center gap-1 text-emerald-400">
              <Zap className="w-3 h-3" />
              <span>p99: 42ms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer System Version */}
      <div className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>MatrixOps Cluster</span>
        </div>
        <span className="font-mono text-slate-400">v2.4-PROD</span>
      </div>
    </aside>
  );
};
