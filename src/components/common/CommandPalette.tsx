import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Server,
  Terminal,
  BookOpen,
  Users,
  Layers,
  ArrowRight,
  Shield,
  Clock,
  ExternalLink,
  Code2,
  X
} from 'lucide-react';
import {
  INITIAL_SERVERS,
  INITIAL_RUNBOOKS,
  INITIAL_TEAM_MEMBERS,
  INITIAL_TASKS_LOYALTY,
  INITIAL_SECRETS
} from '../../data/mockData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (module: string, subTab?: string, entityId?: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle keyboard shortcut global listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Trigger open via custom event or parent
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Aggregate searchable items
  const allItems = [
    // Navigation items
    {
      id: 'nav-capacity',
      type: 'Navigation',
      icon: Clock,
      title: 'Go to Team Capacity & Thailand Working Calendar',
      subtitle: 'Net Manpower calculation, Songkran & public holiday heatmap',
      action: () => onNavigate('capacity')
    },
    {
      id: 'nav-project-loyalty',
      type: 'Navigation',
      icon: Layers,
      title: 'Go to Project 360° Hub (PROJ-LOYALTY)',
      subtitle: 'Tasks Kanban, SRS/MoM sign-offs, RACI directory',
      action: () => onNavigate('projects')
    },
    {
      id: 'nav-architecture',
      type: 'Navigation',
      icon: Server,
      title: 'Go to Architecture & Infra Command',
      subtitle: 'Server inventory, Maintenance ledger, Dependency Graph, Environment Locker',
      action: () => onNavigate('architecture')
    },
    {
      id: 'nav-operations',
      type: 'Navigation',
      icon: Terminal,
      title: 'Go to Operations & SRE Command',
      subtitle: 'CI/CD deployment ledger, Living SOPs, Secrets & SSL Watchdog',
      action: () => onNavigate('operations')
    },
    {
      id: 'nav-governance',
      type: 'Navigation',
      icon: Shield,
      title: 'Go to Governance & RCA Correlator',
      subtitle: 'Time-Travel RCA, 360° Impact Radar, CR vs Bug workspace, 5W1H Audit Logs',
      action: () => onNavigate('governance')
    },
    // Servers
    ...INITIAL_SERVERS.map(s => ({
      id: `server-${s.id}`,
      type: 'Server Asset',
      icon: Server,
      title: s.hostname,
      subtitle: `${s.provider} | ${s.ip} | ${s.primaryService} (${s.tier})`,
      action: () => onNavigate('architecture', 'servers', s.id)
    })),
    // Runbooks
    ...INITIAL_RUNBOOKS.map(r => ({
      id: `runbook-${r.id}`,
      type: 'Living Runbook (SOP)',
      icon: BookOpen,
      title: `${r.code}: ${r.title}`,
      subtitle: `${r.category} | Severity: ${r.severity} | MTTR: ~${r.estimatedMttrMinutes}m`,
      action: () => onNavigate('operations', 'sop', r.id)
    })),
    // APIs & Tasks
    ...INITIAL_TASKS_LOYALTY.map(t => ({
      id: `task-${t.id}`,
      type: 'Project Task / API',
      icon: Code2,
      title: `${t.id}: ${t.title}`,
      subtitle: `${t.status} | SP: ${t.storyPoints} | ${t.techTags.map(tg => tg.value).join(', ')}`,
      action: () => onNavigate('projects', 'tasks', t.id)
    })),
    // Employees
    ...INITIAL_TEAM_MEMBERS.map(e => ({
      id: `emp-${e.id}`,
      type: 'Team Member',
      icon: Users,
      title: `${e.name} (${e.nameTh})`,
      subtitle: `${e.role} | ${e.team} | ${e.email} | ${e.phone}`,
      action: () => onNavigate('capacity', 'members', e.id)
    })),
    // Secrets
    ...INITIAL_SECRETS.map(sec => ({
      id: `sec-${sec.id}`,
      type: 'Secret / SSL Certificate',
      icon: Shield,
      title: sec.name,
      subtitle: `${sec.resourceDomain} | Expires in ${sec.daysRemaining} days (${sec.issuer})`,
      action: () => onNavigate('operations', 'secrets', sec.id)
    }))
  ];

  const filteredItems = allItems.filter(item => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q)
    );
  }).slice(0, 8);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-sm transition-all animate-fadeIn">
      <div 
        className="w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden shadow-cyan-950/50"
        onClick={e => e.stopPropagation()}
      >
        {/* Search input bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-900/90 gap-3">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-base focus:outline-none"
            placeholder="Search across servers, APIs, living SOPs, tasks, employees... (e.g. 'aurora', 'redeem', 'failover')"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-xs text-slate-400 bg-slate-800 border border-slate-700 rounded font-mono">
            ESC
          </kbd>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results list */}
        <div className="max-h-96 overflow-y-auto p-2 divide-y divide-slate-800/40">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-40 text-slate-400" />
              <p className="text-sm font-medium">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-slate-600 mt-1">Try searching for &quot;Postgres&quot;, &quot;SOP&quot;, &quot;Somchai&quot;, or &quot;UAT-01&quot;</p>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                    isSelected 
                      ? 'bg-cyan-950/60 border border-cyan-500/30 text-white' 
                      : 'hover:bg-slate-800/60 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg ${
                      isSelected ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-400'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold truncate text-slate-100">
                          {item.title}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold rounded bg-slate-800 text-slate-400 border border-slate-700/60">
                          {item.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5 font-mono">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 pl-2">
                    {isSelected && (
                      <span className="hidden sm:flex items-center text-xs text-cyan-400 gap-1 font-medium">
                        Jump <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-t border-slate-800 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded font-mono text-[11px]">↑</kbd> <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded font-mono text-[11px]">↓</kbd> to navigate</span>
            <span><kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded font-mono text-[11px]">↵</kbd> to select</span>
          </div>
          <span className="text-slate-500 font-mono">MatrixOps Command v2.4</span>
        </div>
      </div>
    </div>
  );
};
