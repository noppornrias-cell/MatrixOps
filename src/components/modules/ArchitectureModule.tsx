import React, { useState } from 'react';
import {
  Server,
  Network,
  Cpu,
  HardDrive,
  Activity,
  Lock,
  Unlock,
  Plus,
  Play,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Terminal,
  Shield,
  Layers,
  Sparkles,
  ArrowRight,
  Database,
  Zap,
  Globe,
  Sliders
} from 'lucide-react';
import {
  ServerAsset,
  MaintenanceLedgerEntry,
  DepNode,
  DepEdge,
  EnvironmentLock
} from '../../types';
import {
  INITIAL_SERVERS,
  INITIAL_MAINTENANCE_LEDGER,
  INITIAL_DEP_NODES,
  INITIAL_DEP_EDGES,
  INITIAL_ENV_LOCKS
} from '../../data/mockData';
import { formatBangkokDateTime } from '../../utils/formatters';

interface ArchitectureModuleProps {
  initialSubTab?: string;
  initialEntityId?: string;
}

export const ArchitectureModule: React.FC<ArchitectureModuleProps> = ({
  initialSubTab = 'servers',
  initialEntityId
}) => {
  const [activeTab, setActiveTab] = useState<'servers' | 'ledger' | 'depgraph' | 'locker'>((initialSubTab as any) || 'servers');
  const [servers, setServers] = useState<ServerAsset[]>(INITIAL_SERVERS);
  const [ledgerEntries, setLedgerEntries] = useState<MaintenanceLedgerEntry[]>(INITIAL_MAINTENANCE_LEDGER);
  const [nodes, setNodes] = useState<DepNode[]>(INITIAL_DEP_NODES);
  const [edges, setEdges] = useState<DepEdge[]>(INITIAL_DEP_EDGES);
  const [envLocks, setEnvLocks] = useState<EnvironmentLock[]>(INITIAL_ENV_LOCKS);

  // Selected items for modal or inspection
  const [selectedServer, setSelectedServer] = useState<ServerAsset | null>(
    servers.find(s => s.id === initialEntityId) || servers[0]
  );
  const [selectedDepNode, setSelectedDepNode] = useState<DepNode | null>(nodes[3]); // Default loyalty core
  const [executingMaintenanceId, setExecutingMaintenanceId] = useState<string | null>(null);
  const [showScheduleMaintModal, setShowScheduleMaintModal] = useState<boolean>(false);
  const [showLockModal, setShowLockModal] = useState<boolean>(false);
  const [lockTargetEnv, setLockTargetEnv] = useState<EnvironmentLock | null>(null);
  const [lockPurpose, setLockPurpose] = useState('');
  const [lockBranch, setLockBranch] = useState('');

  // Maintenance form
  const [maintType, setMaintType] = useState<'DISK_RESIZE' | 'KERNEL_PATCH' | 'SECURITY_HOTFIX'>('DISK_RESIZE');
  const [maintTitle, setMaintTitle] = useState('EBS NVMe Volume online expansion');
  const [maintServerId, setMaintServerId] = useState('srv-aws-02');

  const handleExecuteMaintenance = (entry: MaintenanceLedgerEntry) => {
    setExecutingMaintenanceId(entry.id);
    setTimeout(() => {
      setLedgerEntries(prev => prev.map(item => {
        if (item.id === entry.id) {
          return {
            ...item,
            status: 'COMPLETED',
            executedAt: new Date().toISOString()
          };
        }
        return item;
      }));
      setExecutingMaintenanceId(null);
    }, 1200);
  };

  const handleToggleLock = (env: EnvironmentLock) => {
    if (env.isLocked) {
      // Unlock
      setEnvLocks(prev => prev.map(e => {
        if (e.id === env.id) {
          return {
            ...e,
            isLocked: false,
            lockedBy: undefined,
            userAvatar: undefined,
            purpose: undefined,
            branchDeploying: undefined,
            lockedAt: undefined,
            expiresAt: undefined
          };
        }
        return e;
      }));
    } else {
      setLockTargetEnv(env);
      setLockPurpose('Running Sprint 44 Regression Test Suite & Bank Webhooks');
      setLockBranch('feature/PROJ-LOYALTY-102-redemption-lock');
      setShowLockModal(true);
    }
  };

  const handleConfirmLock = () => {
    if (!lockTargetEnv) return;
    setEnvLocks(prev => prev.map(e => {
      if (e.id === lockTargetEnv.id) {
        return {
          ...e,
          isLocked: true,
          lockedBy: 'Somchai Prasert (Tech Lead)',
          userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          purpose: lockPurpose,
          branchDeploying: lockBranch,
          lockedAt: new Date().toISOString(),
          expiresAt: new Date(Date.now() + 4 * 3600 * 1000).toISOString()
        };
      }
      return e;
    }));
    setShowLockModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Module 03
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Architecture & Infrastructure Command Hub
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time hybrid fleet telemetry (AWS BKK Outpost, GCP Singapore, On-Prem IDC), living maintenance ledgers, dependency topology, and environment booking locker.
          </p>
        </div>

        {/* Quick Infra Health Indicators */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-slate-400">Total Nodes</div>
            <div className="text-xl font-bold text-white font-mono">{servers.length}</div>
          </div>
          <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-indigo-300">Topology</div>
            <div className="text-xl font-bold text-indigo-400 font-mono">{nodes.length} Svcs</div>
          </div>
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-amber-300">Locked Envs</div>
            <div className="text-xl font-bold text-amber-400 font-mono">
              {envLocks.filter(e => e.isLocked).length}
            </div>
          </div>
        </div>
      </div>

      {/* Module Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('servers')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
            activeTab === 'servers'
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Server className="w-4 h-4" />
          <span>Server Asset Inventory ({servers.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('ledger')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
            activeTab === 'ledger'
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <HardDrive className="w-4 h-4" />
          <span>Maintenance Ledger & Dry-runs ({ledgerEntries.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('depgraph')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
            activeTab === 'depgraph'
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Network className="w-4 h-4" />
          <span>Interactive Dependency Topology</span>
        </button>

        <button
          onClick={() => setActiveTab('locker')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
            activeTab === 'locker'
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Environment Booking Locker</span>
        </button>
      </div>

      {/* TAB 1: Server Asset Inventory */}
      {activeTab === 'servers' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Server List */}
          <div className="lg:col-span-2 space-y-3">
            {servers.map(server => (
              <div
                key={server.id}
                onClick={() => setSelectedServer(server)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedServer?.id === server.id
                    ? 'bg-slate-800/90 border-indigo-500/50 shadow-lg shadow-indigo-950/30'
                    : 'bg-slate-900/70 border-slate-800 hover:bg-slate-850'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl border ${
                      server.health === 'HEALTHY'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : server.health === 'WARNING'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                    }`}>
                      <Server className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-white">
                          {server.hostname}
                        </span>
                        <span className={`px-1.5 py-0.2 text-[9px] uppercase font-mono font-bold rounded ${
                          server.tier === 'PRODUCTION'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        }`}>
                          {server.tier}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                        {server.provider} • {server.region} • IP: {server.ip} ({server.privateIp})
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center font-mono text-xs">
                    <span className="text-slate-400">Uptime: <strong className="text-slate-200">{server.uptimeDays}d</strong></span>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                      server.health === 'HEALTHY'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {server.health}
                    </span>
                  </div>
                </div>

                {/* Resource Bars */}
                <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-slate-800/80 text-[11px] font-mono">
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>CPU ({server.cpuCores}c)</span>
                      <span className="text-slate-200">{server.cpuUsagePercent}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1">
                      <div
                        className={`h-1 rounded-full ${server.cpuUsagePercent > 70 ? 'bg-amber-500' : 'bg-cyan-500'}`}
                        style={{ width: `${server.cpuUsagePercent}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>RAM ({server.ramGb}GB)</span>
                      <span className="text-slate-200">{server.ramUsagePercent}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1">
                      <div
                        className={`h-1 rounded-full ${server.ramUsagePercent > 80 ? 'bg-rose-500' : 'bg-indigo-500'}`}
                        style={{ width: `${server.ramUsagePercent}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Disk ({server.diskGb}GB)</span>
                      <span className="text-slate-200">{server.diskUsagePercent}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1">
                      <div
                        className={`h-1 rounded-full ${server.diskUsagePercent > 80 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                        style={{ width: `${server.diskUsagePercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Server Deep Inspection Drawer */}
          {selectedServer && (
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-sm font-bold text-white">Node Specification & Health</h3>
                </div>
                <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-800 text-slate-300">
                  {selectedServer.id}
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Primary Workload</span>
                  <span className="text-white font-medium">{selectedServer.primaryService}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono">
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">OS & Kernel</span>
                    <span className="text-slate-200 text-[11px]">{selectedServer.os}</span>
                    <span className="text-slate-400 text-[10px] block mt-0.5">{selectedServer.kernel}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">Location / Zone</span>
                    <span className="text-cyan-300 text-[11px]">{selectedServer.region}</span>
                    <span className="text-slate-400 text-[10px] block mt-0.5">{selectedServer.zone}</span>
                  </div>
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold mb-1">Tags</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedServer.tags.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono border border-slate-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex gap-2">
                  <button
                    onClick={() => {
                      setActiveTab('ledger');
                      setMaintServerId(selectedServer.id);
                    }}
                    className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
                  >
                    <HardDrive className="w-3.5 h-3.5" />
                    <span>Schedule Maintenance</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Maintenance Ledger (Disk resize, Kernel patching, Dry-runs) */}
      {activeTab === 'ledger' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-indigo-400" />
              <h3 className="text-xs font-bold text-slate-200">
                Server Maintenance Ledger & Safe Zero-Downtime Playbooks
              </h3>
            </div>
            <button
              onClick={() => setShowScheduleMaintModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record Maintenance Request</span>
            </button>
          </div>

          <div className="space-y-4">
            {ledgerEntries.map(entry => (
              <div
                key={entry.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {entry.id}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] uppercase font-bold rounded bg-slate-800 text-slate-300">
                      {entry.type.replace('_', ' ')}
                    </span>
                    {entry.cveCode && (
                      <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {entry.cveCode}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-0.5 text-xs font-bold rounded ${
                      entry.status === 'COMPLETED'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : entry.status === 'IN_PROGRESS'
                        ? 'bg-cyan-500/20 text-cyan-300 animate-pulse'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {entry.status}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white">
                    {entry.title}
                  </h4>
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400 mt-1">
                    <span>Host: <strong className="text-slate-200">{entry.hostname}</strong></span>
                    <span>Window: <strong className="text-cyan-400">{entry.scheduledWindow}</strong></span>
                    <span>Lead Engineer: <strong className="text-slate-200">{entry.engineer}</strong></span>
                  </div>
                </div>

                {/* Execution Script with Dry-run verified flag */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-1 font-semibold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Execution Plan (Dry-run Passed)
                      </span>
                    </div>
                    <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto">
                      {entry.executionScript}
                    </pre>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-1 font-semibold text-amber-400">
                        <AlertTriangle className="w-3.5 h-3.5" /> Rollback Procedure
                      </span>
                    </div>
                    <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-amber-300 overflow-x-auto">
                      {entry.rollbackScript}
                    </pre>
                  </div>
                </div>

                {/* Action trigger */}
                {entry.status === 'SCHEDULED' && (
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => handleExecuteMaintenance(entry)}
                      disabled={executingMaintenanceId === entry.id}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-colors disabled:opacity-50"
                    >
                      {executingMaintenanceId === entry.id ? (
                        <>
                          <Clock className="w-4 h-4 animate-spin" />
                          <span>Executing Dry-run & Applying Patch...</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>Execute Verified Maintenance Window</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Interactive Dependency Topology Graph */}
      {activeTab === 'depgraph' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Network className="w-4 h-4 text-cyan-400" />
                Live Architecture & Microservices Dependency Mesh
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Click any service node in the interactive topology map to inspect latency bottlenecks, RPS throughput, and downstream impact.
              </p>
            </div>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-lg border border-cyan-500/30">
              Active Mesh: PROD-BKK
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Interactive SVG Diagram */}
            <div className="lg:col-span-2 p-4 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl overflow-hidden relative min-h-[420px] bg-tech-grid">
              <svg className="w-full h-[400px]" viewBox="0 0 1000 480">
                {/* Render Connective Edges */}
                {edges.map(edge => {
                  const sourceNode = nodes.find(n => n.id === edge.source);
                  const targetNode = nodes.find(n => n.id === edge.target);
                  if (!sourceNode || !targetNode) return null;

                  return (
                    <g key={edge.id}>
                      <line
                        x1={sourceNode.x + 80}
                        y1={sourceNode.y + 35}
                        x2={targetNode.x + 10}
                        y2={targetNode.y + 35}
                        stroke={edge.status === 'SLOW' ? '#f59e0b' : '#38bdf8'}
                        strokeWidth={edge.status === 'SLOW' ? 2.5 : 1.5}
                        strokeDasharray={edge.status === 'SLOW' ? '6 4' : 'none'}
                        opacity={0.7}
                      />
                      {/* Pulse marker animation */}
                      <circle
                        cx={(sourceNode.x + targetNode.x + 90) / 2}
                        cy={(sourceNode.y + targetNode.y + 70) / 2}
                        r="3"
                        fill={edge.status === 'SLOW' ? '#f59e0b' : '#38bdf8'}
                        className="animate-ping"
                      />
                    </g>
                  );
                })}

                {/* Render Service Nodes */}
                {nodes.map(node => {
                  const isSelected = selectedDepNode?.id === node.id;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedDepNode(node)}
                      className="cursor-pointer group"
                    >
                      <rect
                        width="170"
                        height="70"
                        rx="12"
                        fill={isSelected ? '#1e293b' : '#0f172a'}
                        stroke={
                          node.status === 'DEGRADED'
                            ? '#f43f5e'
                            : isSelected
                            ? '#38bdf8'
                            : '#334155'
                        }
                        strokeWidth={isSelected ? 2.5 : 1.5}
                        className="transition-all group-hover:stroke-cyan-400"
                      />
                      {/* Node Status Dot */}
                      <circle
                        cx="18"
                        cy="22"
                        r="5"
                        fill={node.status === 'HEALTHY' ? '#10b981' : '#f43f5e'}
                      />
                      {/* Category Badge */}
                      <text x="32" y="24" fill="#94a3b8" fontSize="10" fontFamily="sans-serif" fontWeight="bold">
                        {node.category}
                      </text>
                      {/* Node Name */}
                      <text x="16" y="44" fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
                        {node.name.length > 20 ? node.name.substring(0, 18) + '...' : node.name}
                      </text>
                      {/* Metrics: RPS & Latency */}
                      <text x="16" y="60" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">
                        {node.throughputRps} RPS • {node.latencyMs}ms
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected Node Inspector */}
            {selectedDepNode && (
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-cyan-400" />
                    <h4 className="text-sm font-bold text-white">Node Telemetry</h4>
                  </div>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                    selectedDepNode.status === 'HEALTHY'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-rose-500/20 text-rose-300'
                  }`}>
                    {selectedDepNode.status}
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <h5 className="font-bold text-slate-100 text-sm">{selectedDepNode.name}</h5>
                    <span className="text-slate-400 font-mono text-[11px]">{selectedDepNode.category}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 font-mono">
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-slate-500 text-[10px] block">Avg Latency (p99)</span>
                      <span className="text-cyan-300 font-bold text-base">{selectedDepNode.latencyMs} ms</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-slate-500 text-[10px] block">Error Rate</span>
                      <span className={`font-bold text-base ${selectedDepNode.errorRate > 0.1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {selectedDepNode.errorRate}%
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono">
                    <span className="text-slate-500 text-[10px] block">Throughput</span>
                    <span className="text-white font-bold text-base">{selectedDepNode.throughputRps.toLocaleString()} req/s</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: Environment Booking Locker */}
      {activeTab === 'locker' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <h3 className="text-sm font-bold text-white">
              Environment Booking Locker (Prevents QA Collision & Deployment Overwrites)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Guarantees exclusive testing windows for staging, UAT, and load testing pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {envLocks.map(env => (
              <div
                key={env.id}
                className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
                  env.isLocked
                    ? 'bg-slate-900/90 border-amber-500/40 shadow-lg shadow-amber-950/20'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-slate-200">
                      {env.envName}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded ${
                      env.isLocked
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {env.isLocked ? 'LOCKED' : 'AVAILABLE'}
                    </span>
                  </div>

                  {env.isLocked ? (
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                      <div className="flex items-center gap-2">
                        {env.userAvatar && (
                          <img
                            src={env.userAvatar}
                            alt={env.lockedBy}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                        )}
                        <span className="font-semibold text-amber-300">{env.lockedBy}</span>
                      </div>
                      <p className="text-slate-300 text-[11px]">{env.purpose}</p>
                      {env.branchDeploying && (
                        <div className="text-[10px] font-mono text-cyan-300 bg-slate-900 px-2 py-1 rounded">
                          Branch: {env.branchDeploying}
                        </div>
                      )}
                      <div className="text-[10px] text-slate-500 font-mono pt-1 border-t border-slate-800">
                        Expires: {formatBangkokDateTime(env.expiresAt || '')}
                      </div>
                    </div>
                  ) : (
                    <div className="py-6 text-center text-xs text-slate-500">
                      <Unlock className="w-8 h-8 mx-auto mb-1 opacity-30 text-emerald-400" />
                      <span>Ready for deployment locking</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-800/80">
                  <button
                    onClick={() => handleToggleLock(env)}
                    className={`w-full py-2 rounded-xl text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2 ${
                      env.isLocked
                        ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    }`}
                  >
                    {env.isLocked ? (
                      <>
                        <Unlock className="w-3.5 h-3.5" />
                        <span>Release Environment Lock</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Acquire Exclusive Lock (4h)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lock Environment Modal */}
      {showLockModal && lockTargetEnv && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 text-amber-400">
              <Lock className="w-5 h-5" />
              <h3 className="text-sm font-bold text-white">Acquire Exclusive Environment Lock</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Target Environment</label>
                <input
                  type="text"
                  disabled
                  value={lockTargetEnv.envName}
                  className="w-full bg-slate-950 text-slate-400 border border-slate-800 rounded-xl p-2.5 font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Lock Purpose / Test Scope</label>
                <textarea
                  value={lockPurpose}
                  onChange={e => setLockPurpose(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2.5 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Active Git Branch</label>
                <input
                  type="text"
                  value={lockBranch}
                  onChange={e => setLockBranch(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2.5 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setShowLockModal(false)}
                className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLock}
                className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md"
              >
                Lock Environment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
