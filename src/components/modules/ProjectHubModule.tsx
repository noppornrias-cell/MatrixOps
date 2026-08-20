import React, { useState } from 'react';
import {
  Layers,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Users,
  Tag,
  Shield,
  Code2,
  Database,
  ExternalLink,
  Plus,
  Filter,
  Check,
  X,
  Phone,
  MessageSquare,
  Sparkles,
  AlertTriangle,
  Lock,
  ChevronRight
} from 'lucide-react';
import { ProjectTask, DocSignOff, RaciContact } from '../../types';
import {
  INITIAL_TASKS_LOYALTY,
  INITIAL_DOCS_LOYALTY,
  RACI_CONTACTS,
  INITIAL_TEAM_MEMBERS
} from '../../data/mockData';
import { calculateBlockerAging, formatBangkokDateTime } from '../../utils/formatters';

interface ProjectHubModuleProps {
  initialSubTab?: string;
  initialEntityId?: string;
}

export const ProjectHubModule: React.FC<ProjectHubModuleProps> = ({
  initialSubTab = 'tasks',
  initialEntityId
}) => {
  const [activeTab, setActiveTab] = useState<'tasks' | 'docs' | 'raci' | 'overview'>((initialSubTab as any) || 'tasks');
  const [tasks, setTasks] = useState<ProjectTask[]>(INITIAL_TASKS_LOYALTY);
  const [docs, setDocs] = useState<DocSignOff[]>(INITIAL_DOCS_LOYALTY);
  const [selectedTaskFilter, setSelectedTaskFilter] = useState<'ALL' | 'BLOCKED' | 'IN_PROGRESS' | 'DONE'>('ALL');
  const [selectedDocId, setSelectedDocId] = useState<string>(docs[0]?.id || '');
  const [showNewTaskModal, setShowNewTaskModal] = useState<boolean>(false);
  const [showSignModal, setShowSignModal] = useState<boolean>(false);
  const [signingDoc, setSigningDoc] = useState<DocSignOff | null>(null);

  // New task form state
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('emp-003');
  const [newTaskPoints, setNewTaskPoints] = useState(5);
  const [newTaskTechCategory, setNewTaskTechCategory] = useState<'API' | 'DB' | 'INFRA'>('API');
  const [newTaskTechValue, setNewTaskTechValue] = useState('POST /v2/points/voucher-lock');

  const filteredTasks = tasks.filter(t => {
    if (selectedTaskFilter === 'BLOCKED') return t.isBlocked;
    if (selectedTaskFilter === 'IN_PROGRESS') return t.status === 'IN_PROGRESS';
    if (selectedTaskFilter === 'DONE') return t.status === 'DONE';
    return true;
  });

  const blockedTasksCount = tasks.filter(t => t.isBlocked).length;
  const activeDoc = docs.find(d => d.id === selectedDocId) || docs[0];

  const handleResolveBlocker = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          isBlocked: false,
          blockedSince: undefined,
          blockerReason: undefined,
          status: 'IN_PROGRESS'
        };
      }
      return t;
    }));
  };

  const handleCreateTask = () => {
    if (!newTaskTitle.trim()) return;
    const newTask: ProjectTask = {
      id: `TASK-LOYALTY-${100 + tasks.length + 1}`,
      projectId: 'PROJ-LOYALTY',
      title: newTaskTitle,
      description: newTaskDesc,
      status: 'TODO',
      priority: 'HIGH',
      assigneeId: newTaskAssignee,
      storyPoints: Number(newTaskPoints),
      techTags: [{ category: newTaskTechCategory, value: newTaskTechValue }],
      isBlocked: false,
      dueDate: '2026-08-30'
    };
    setTasks(prev => [newTask, ...prev]);
    setShowNewTaskModal(false);
    setNewTaskTitle('');
    setNewTaskDesc('');
  };

  const handleSignOffDoc = (docId: string) => {
    setDocs(prev => prev.map(d => {
      if (d.id === docId) {
        return {
          ...d,
          status: 'APPROVED',
          approvers: d.approvers.map(a => {
            if (a.name.includes('Somchai') || a.role.includes('Tech Lead') || a.status === 'PENDING') {
              return {
                ...a,
                status: 'APPROVED',
                signedAt: new Date().toISOString(),
                comment: 'Digitally verified and approved via MatrixOps Command Center'
              };
            }
            return a;
          })
        };
      }
      return d;
    }));
    setShowSignModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Project Banner Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
              PROJ-LOYALTY
            </span>
            <span className="px-2 py-0.5 text-xs font-bold uppercase rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Sprint 44 (Live in Prod)
            </span>
            <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-slate-800 text-slate-400 border border-slate-700">
              Target Release: 28 Aug 2026
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Project 360° Hub: NextGen Real-time Points & Tier Settlement Engine
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
            High-throughput enterprise loyalty ledger supporting 850 retail outlets with PostgreSQL Aurora partitioning and Redis Sentinel distributed locking.
          </p>
        </div>

        {/* Quick Project Health Gauges */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-slate-400">Tasks Total</div>
            <div className="text-xl font-bold text-white font-mono">{tasks.length}</div>
          </div>
          <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/30 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-rose-300">Blockers</div>
            <div className="text-xl font-bold text-rose-400 font-mono flex items-center justify-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {blockedTasksCount}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-emerald-300">Doc Sign-offs</div>
            <div className="text-xl font-bold text-emerald-400 font-mono">2 / 3</div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-1">
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'tasks'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>Tasks & Tech Tagging ({tasks.length})</span>
          {blockedTasksCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-rose-500/30 text-rose-300 text-[10px] font-mono border border-rose-500/40">
              {blockedTasksCount} Blocker
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('docs')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'docs'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Docs & Governance Sign-offs ({docs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('raci')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'raci'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Cross-Team RACI Directory</span>
        </button>
      </div>

      {/* TAB 1: Tasks with Tech Tagging & Blocker Aging Timer */}
      {activeTab === 'tasks' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 font-medium">Filter:</span>
              {(['ALL', 'BLOCKED', 'IN_PROGRESS', 'DONE'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setSelectedTaskFilter(f)}
                  className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                    selectedTaskFilter === f
                      ? 'bg-cyan-600 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {f.replace('_', ' ')}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowNewTaskModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-md transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Tech Task</span>
            </button>
          </div>

          {/* Tasks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTasks.map(task => {
              const assignee = INITIAL_TEAM_MEMBERS.find(m => m.id === task.assigneeId);
              const blockerInfo = task.isBlocked ? calculateBlockerAging(task.blockedSince) : null;

              return (
                <div
                  key={task.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                    task.isBlocked
                      ? 'bg-gradient-to-br from-rose-950/20 via-slate-900 to-slate-900 border-rose-500/40 shadow-lg shadow-rose-950/20'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Top bar: ID, Priority, Status */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-cyan-400">
                          {task.id}
                        </span>
                        <span className={`px-2 py-0.5 text-[10px] uppercase font-extrabold rounded ${
                          task.priority === 'CRITICAL'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : task.priority === 'HIGH'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        }`}>
                          {task.priority}
                        </span>
                      </div>

                      <span className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded ${
                        task.status === 'DONE'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : task.status === 'BLOCKED'
                          ? 'bg-rose-500 text-white animate-pulse'
                          : 'bg-blue-500/20 text-blue-300'
                      }`}>
                        {task.status}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-sm font-bold text-slate-100 leading-snug">
                        {task.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {task.description}
                      </p>
                    </div>

                    {/* Blocker Aging Timer (Crucial NFR) */}
                    {task.isBlocked && blockerInfo && (
                      <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-rose-300">
                            <Clock className="w-3.5 h-3.5 animate-spin" />
                            <span>Blocker Aging: <strong className="font-mono text-white text-sm">{blockerInfo.formattedString}</strong></span>
                          </div>
                          <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-rose-500 text-white font-mono">
                            {blockerInfo.severity.toUpperCase()} RISK
                          </span>
                        </div>
                        <p className="text-xs text-rose-200">
                          {task.blockerReason}
                        </p>
                        <div className="flex items-center justify-between text-[11px] text-rose-300/80 pt-1 border-t border-rose-500/30">
                          <span>Owner: <strong>{task.blockerOwner}</strong></span>
                          <button
                            onClick={() => handleResolveBlocker(task.id)}
                            className="px-2 py-0.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-bold shadow transition-colors"
                          >
                            Mark Unblocked
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Tech Tags: API endpoints, DB Tables, Infra */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {task.techTags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold border ${
                            tag.category === 'API'
                              ? 'bg-blue-950/40 text-blue-300 border-blue-500/30'
                              : tag.category === 'DB'
                              ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30'
                              : tag.category === 'CACHE'
                              ? 'bg-amber-950/40 text-amber-300 border-amber-500/30'
                              : 'bg-purple-950/40 text-purple-300 border-purple-500/30'
                          }`}
                        >
                          <Tag className="w-2.5 h-2.5" />
                          <span>{tag.value}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer: Assignee & Points */}
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-800/80 text-xs">
                    <div className="flex items-center gap-2">
                      {assignee && (
                        <>
                          <img
                            src={assignee.avatar}
                            alt={assignee.name}
                            className="w-5 h-5 rounded-full object-cover"
                          />
                          <span className="text-slate-300 font-medium">
                            {assignee.name.split(' ')[0]}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-2 font-mono text-slate-400">
                      <span>SP: <strong className="text-cyan-400">{task.storyPoints}</strong></span>
                      <span>•</span>
                      <span>Due: {task.dueDate}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Docs Sign-offs (SRS / ADR / MoM with cryptographic SHA256) */}
      {activeTab === 'docs' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Docs List sidebar */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Architecture & Governance Artifacts
            </h3>
            {docs.map(doc => (
              <div
                key={doc.id}
                onClick={() => setSelectedDocId(doc.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                  selectedDocId === doc.id
                    ? 'bg-slate-800 border-cyan-500/50 shadow-md shadow-cyan-950/30'
                    : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {doc.docType}
                  </span>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                    doc.status === 'APPROVED'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {doc.status}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-200 line-clamp-2">
                  {doc.title}
                </h4>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 font-mono">
                  <span>{doc.version}</span>
                  <span>{doc.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Active Document Viewer & Digital Sign-off Pad */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
              {/* Document Header */}
              <div className="border-b border-slate-800 pb-4">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-cyan-400" />
                    <h2 className="text-lg font-bold text-white">
                      {activeDoc.title}
                    </h2>
                  </div>
                  {activeDoc.status === 'PENDING_APPROVAL' && (
                    <button
                      onClick={() => {
                        setSigningDoc(activeDoc);
                        setShowSignModal(true);
                      }}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Authorize Sign-off</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3 text-xs font-mono text-slate-400">
                  <div>Version: <strong className="text-slate-200">{activeDoc.version}</strong></div>
                  <div>Author: <strong className="text-slate-200">{activeDoc.author}</strong></div>
                  <div>Date: <strong className="text-slate-200">{activeDoc.date}</strong></div>
                </div>

                {/* Cryptographic SHA256 integrity hash */}
                <div className="mt-3 p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center gap-2 overflow-x-auto">
                  <Shield className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="text-slate-500">Hash:</span>
                  <span className="text-cyan-300 truncate">{activeDoc.hash}</span>
                </div>
              </div>

              {/* Document Content */}
              <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono whitespace-pre-wrap">
                {activeDoc.content}
              </div>

              {/* Approvers Roster */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Designated Approvers & Digital Signatures
                </h4>
                <div className="space-y-2">
                  {activeDoc.approvers.map((approver, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={approver.avatar}
                          alt={approver.name}
                          className="w-7 h-7 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-semibold text-slate-200">
                            {approver.name}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {approver.role}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded ${
                          approver.status === 'APPROVED'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}>
                          {approver.status}
                        </span>
                        {approver.signedAt && (
                          <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                            {approver.signedAt}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Cross-Team RACI Contact Directory */}
      {activeTab === 'raci' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <h3 className="text-sm font-bold text-white">
              RACI Matrix (Responsible, Accountable, Consulted, Informed) & Escalation Paths
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Guarantees immediate emergency outreach during Sev-1 / Sev-2 outages with verified phone hotlines and Slack channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RACI_CONTACTS.map(raci => (
              <div
                key={raci.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-cyan-400" />
                    <h4 className="text-sm font-bold text-slate-100">
                      {raci.domain}
                    </h4>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2 rounded-lg bg-blue-950/30 border border-blue-500/20">
                      <span className="font-bold text-blue-300 block mb-0.5">[R] Responsible</span>
                      <span className="text-slate-200">{raci.responsible}</span>
                    </div>

                    <div className="p-2 rounded-lg bg-purple-950/30 border border-purple-500/20">
                      <span className="font-bold text-purple-300 block mb-0.5">[A] Accountable</span>
                      <span className="text-slate-200">{raci.accountable}</span>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-800/40 border border-slate-700/50">
                      <span className="font-bold text-amber-300 block mb-0.5">[C] Consulted</span>
                      <span className="text-slate-300">{raci.consulted.join(', ')}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Phone className="w-3.5 h-3.5 text-emerald-400" /> Hotline:
                    </span>
                    <span className="font-mono font-semibold text-emerald-300">{raci.escalationPhone}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="flex items-center gap-1 text-slate-400">
                      <MessageSquare className="w-3.5 h-3.5 text-cyan-400" /> Slack:
                    </span>
                    <span className="font-mono text-cyan-300">{raci.slackChannel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* New Task Modal */}
      {showNewTaskModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-cyan-400" />
                Create New Tech Task with API / DB Tagging
              </h3>
              <button
                onClick={() => setShowNewTaskModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Task Title</label>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. Implement Redis Distributed Lock for flash checkout"
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2.5 text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Description</label>
                <textarea
                  value={newTaskDesc}
                  onChange={e => setNewTaskDesc(e.target.value)}
                  rows={2}
                  placeholder="Provide technical implementation details..."
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2.5 text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Assignee</label>
                  <select
                    value={newTaskAssignee}
                    onChange={e => setNewTaskAssignee(e.target.value)}
                    className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2.5 text-xs focus:outline-none focus:border-cyan-500"
                  >
                    {INITIAL_TEAM_MEMBERS.map(m => (
                      <option key={m.id} value={m.id}>{m.name} ({m.role})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Story Points (Fibonacci)</label>
                  <select
                    value={newTaskPoints}
                    onChange={e => setNewTaskPoints(Number(e.target.value))}
                    className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2.5 text-xs focus:outline-none focus:border-cyan-500 font-mono"
                  >
                    <option value={1}>1 SP (Trivial)</option>
                    <option value={2}>2 SP (Simple)</option>
                    <option value={3}>3 SP (Medium)</option>
                    <option value={5}>5 SP (Complex)</option>
                    <option value={8}>8 SP (Epic)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Tech Tag Type</label>
                  <select
                    value={newTaskTechCategory}
                    onChange={e => setNewTaskTechCategory(e.target.value as any)}
                    className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2 text-xs focus:outline-none"
                  >
                    <option value="API">API Endpoint</option>
                    <option value="DB">DB Table/Schema</option>
                    <option value="INFRA">Infrastructure</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-slate-300 font-medium mb-1">Tag Value</label>
                  <input
                    type="text"
                    value={newTaskTechValue}
                    onChange={e => setNewTaskTechValue(e.target.value)}
                    placeholder="POST /v2/points/redeem"
                    className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2 text-xs focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setShowNewTaskModal(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTask}
                className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md"
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sign-off confirmation modal */}
      {showSignModal && signingDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <Shield className="w-5 h-5" />
              <h3 className="text-sm font-bold text-white">Digital Sign-off Authorization</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              You are applying your digital signature as <strong className="text-white">Somchai Prasert (Tech Lead / SRE)</strong> to document <strong className="text-cyan-300">{signingDoc.title}</strong>.
            </p>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400">
              SHA256: {signingDoc.hash}
            </div>
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowSignModal(false)}
                className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSignOffDoc(signingDoc.id)}
                className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md"
              >
                Confirm & Sign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
