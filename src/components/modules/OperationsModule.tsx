import React, { useState } from 'react';
import {
  Terminal,
  GitCommit,
  Database,
  BookOpen,
  Shield,
  Clock,
  Play,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Code2,
  RefreshCw,
  Copy,
  ChevronRight,
  Layers,
  Sparkles,
  Key
} from 'lucide-react';
import { DeploymentLog, LivingRunbook, SecretWatchItem } from '../../types';
import {
  INITIAL_DEPLOYMENT_LOGS,
  INITIAL_RUNBOOKS,
  INITIAL_SECRETS
} from '../../data/mockData';
import { formatBangkokDateTime } from '../../utils/formatters';

interface OperationsModuleProps {
  initialSubTab?: string;
  initialEntityId?: string;
}

export const OperationsModule: React.FC<OperationsModuleProps> = ({
  initialSubTab = 'deployments',
  initialEntityId
}) => {
  const [activeTab, setActiveTab] = useState<'deployments' | 'sop' | 'secrets'>((initialSubTab as any) || 'deployments');
  const [deployments, setDeployments] = useState<DeploymentLog[]>(INITIAL_DEPLOYMENT_LOGS);
  const [runbooks, setRunbooks] = useState<LivingRunbook[]>(INITIAL_RUNBOOKS);
  const [secrets, setSecrets] = useState<SecretWatchItem[]>(INITIAL_SECRETS);

  const [selectedRunbookId, setSelectedRunbookId] = useState<string>(
    runbooks.find(r => r.id === initialEntityId)?.id || runbooks[0]?.id || ''
  );
  const [activeRunbookStep, setActiveRunbookStep] = useState<number>(1);
  const [isExecutingStep, setIsExecutingStep] = useState<boolean>(false);
  const [executionOutput, setExecutionOutput] = useState<string | null>(null);
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);
  const [rotatingSecretId, setRotatingSecretId] = useState<string | null>(null);

  const activeRunbook = runbooks.find(r => r.id === selectedRunbookId) || runbooks[0];

  const handleExecuteRunbookStep = (stepNumber: number) => {
    setIsExecutingStep(true);
    setExecutionOutput(null);
    setTimeout(() => {
      setIsExecutingStep(false);
      const step = activeRunbook?.steps.find(s => s.stepNumber === stepNumber);
      setExecutionOutput(
        `[${new Date().toISOString()}] EXECUTION COMPLETE (EXIT 0):\n${step?.expectedOutput || 'Success'}`
      );
    }, 1000);
  };

  const handleRotateSecret = (secretId: string) => {
    setRotatingSecretId(secretId);
    setTimeout(() => {
      setSecrets(prev => prev.map(s => {
        if (s.id === secretId) {
          return {
            ...s,
            daysRemaining: 90,
            lastRotated: '2026-08-20',
            expiresAt: '2026-11-20T00:00:00Z'
          };
        }
        return s;
      }));
      setRotatingSecretId(null);
    }, 1500);
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeIndex(idx);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950/30 to-slate-900 border border-slate-800 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Module 04
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Operations & SRE Command Center
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Immutable CI/CD deployment ledger with PostgreSQL migration diffs, interactive living SOP runbooks, and automated SSL/secret expiry watchdog.
          </p>
        </div>

        {/* Quick Operations Health Badges */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-slate-400">Deployments</div>
            <div className="text-xl font-bold text-white font-mono">{deployments.length}</div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-emerald-300">Runbooks</div>
            <div className="text-xl font-bold text-emerald-400 font-mono">{runbooks.length} Active</div>
          </div>
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-amber-300">Expiring (&lt;30d)</div>
            <div className="text-xl font-bold text-amber-400 font-mono">
              {secrets.filter(s => s.daysRemaining <= 30).length}
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-1">
        <button
          onClick={() => setActiveTab('deployments')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'deployments'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <GitCommit className="w-4 h-4" />
          <span>CI/CD Deployment & DB Migration Ledger ({deployments.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('sop')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'sop'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Living SOP / Runbook Interactive Viewer</span>
        </button>

        <button
          onClick={() => setActiveTab('secrets')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'secrets'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Key className="w-4 h-4" />
          <span>Secrets & SSL Expiry Watchdog ({secrets.length})</span>
        </button>
      </div>

      {/* TAB 1: CI/CD Deployment Ledger (with git commits & DB migration script log) */}
      {activeTab === 'deployments' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <h3 className="text-sm font-bold text-white">
              Production CI/CD Audit Trail & Flyway / Liquibase Database Migrations
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Tracks git commit hashes, author metadata, automated test pass rates, and exact SQL schema alterations.
            </p>
          </div>

          <div className="space-y-4">
            {deployments.map(dep => (
              <div
                key={dep.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4"
              >
                {/* Pipeline Top Line */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Pipeline #{dep.pipelineNumber}
                    </span>
                    <span className="font-mono text-xs font-bold text-white">
                      {dep.service}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] uppercase font-bold rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {dep.environment}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-800 text-slate-300">
                      Branch: {dep.branch}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                    <span>{formatBangkokDateTime(dep.timestamp)}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                      {dep.status}
                    </span>
                  </div>
                </div>

                {/* Commit Meta */}
                <div className="flex items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={dep.authorAvatar}
                      alt={dep.author}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-700"
                    />
                    <div>
                      <div className="font-semibold text-slate-200">
                        {dep.commitMessage}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono flex items-center gap-2 mt-0.5">
                        <span>Author: {dep.author}</span>
                        <span>•</span>
                        <span>Commit: <strong className="text-cyan-400">{dep.commitHash}</strong></span>
                        <span>•</span>
                        <span>Duration: {dep.durationSeconds}s</span>
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-slate-400">
                    <span>Unit: <strong className="text-emerald-400">{dep.testStats.unitPassed} passed</strong></span>
                    <span>•</span>
                    <span>Coverage: <strong className="text-cyan-400">{dep.testStats.coveragePct}%</strong></span>
                  </div>
                </div>

                {/* Embedded DB Migration Script Log */}
                {dep.hasDbMigration && dep.migrationScript && (
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                        <Database className="w-4 h-4 text-cyan-400" />
                        <span>Database Migration: <span className="font-mono">{dep.migrationScript.filename}</span></span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                        Exec: {dep.migrationScript.executionTimeMs}ms • Dry-Run Passed
                      </span>
                    </div>

                    <pre className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 text-[11px] font-mono text-emerald-300 overflow-x-auto">
                      {dep.migrationScript.upSql}
                    </pre>

                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                      <span>Affected Tables: {dep.migrationScript.affectedTables.join(', ')}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Living SOP/Runbook viewer with SQL snippets */}
      {activeTab === 'sop' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Runbook Sidebar selector */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Interactive SRE Runbooks
            </h3>
            {runbooks.map(rb => (
              <div
                key={rb.id}
                onClick={() => setSelectedRunbookId(rb.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                  selectedRunbookId === rb.id
                    ? 'bg-slate-800 border-emerald-500/50 shadow-md shadow-emerald-950/30'
                    : 'bg-slate-900/60 border-slate-800 hover:bg-slate-850'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {rb.code}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-500/20 text-rose-300">
                    {rb.severity}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-200">
                  {rb.title}
                </h4>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 font-mono">
                  <span>MTTR: ~{rb.estimatedMttrMinutes} min</span>
                  <span>{rb.category}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Living Runbook Step-by-Step Interactive Executor */}
          {activeRunbook && (
            <div className="lg:col-span-2 space-y-4">
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">
                      {activeRunbook.title}
                    </h3>
                    <span className="text-xs font-mono text-slate-400">
                      Author: {activeRunbook.author}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {activeRunbook.tags.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Steps Accordion / Progression */}
                <div className="space-y-3">
                  {activeRunbook.steps.map(step => (
                    <div
                      key={step.stepNumber}
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center justify-center font-mono border border-emerald-500/30">
                            {step.stepNumber}
                          </span>
                          <h4 className="text-xs font-bold text-slate-100">
                            {step.title}
                          </h4>
                        </div>
                        <span className="px-2 py-0.5 text-[10px] uppercase font-mono font-bold rounded bg-slate-800 text-cyan-300">
                          {step.snippetType}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400">
                        {step.description}
                      </p>

                      {/* Code block with copy button */}
                      <div className="relative">
                        <pre className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto">
                          {step.code}
                        </pre>
                        <button
                          onClick={() => handleCopy(step.code, step.stepNumber)}
                          className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                          title="Copy snippet"
                        >
                          {copiedCodeIndex === step.stepNumber ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-xs">
                        <span className="text-slate-400 text-[11px]">
                          Expected: <strong className="text-slate-300">{step.expectedOutput}</strong>
                        </span>
                        <button
                          onClick={() => handleExecuteRunbookStep(step.stepNumber)}
                          disabled={isExecutingStep}
                          className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow transition-colors flex items-center gap-1.5"
                        >
                          {isExecutingStep ? (
                            <>
                              <Clock className="w-3.5 h-3.5 animate-spin" />
                              <span>Executing...</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5" />
                              <span>Run Step Direct</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Console Output Drawer */}
                {executionOutput && (
                  <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/40 text-xs font-mono text-emerald-400 whitespace-pre-wrap animate-fadeIn">
                    {executionOutput}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Secrets & SSL Expiry Watchdog */}
      {activeTab === 'secrets' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <h3 className="text-sm font-bold text-white">
              Enterprise Secrets, TLS/SSL Certificates & API Token Lifecycle Watchdog
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Guarantees zero service disruptions due to expired certificates or stale IAM webhook credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {secrets.map(sec => {
              const isUrgent = sec.daysRemaining <= 15;
              return (
                <div
                  key={sec.id}
                  className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
                    isUrgent
                      ? 'bg-gradient-to-br from-amber-950/20 via-slate-900 to-slate-900 border-amber-500/40 shadow-lg shadow-amber-950/20'
                      : 'bg-slate-900/80 border-slate-800'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded bg-slate-800 text-slate-300">
                        {sec.type.replace(/_/g, ' ')}
                      </span>
                      <span className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded ${
                        isUrgent
                          ? 'bg-amber-500 text-slate-950 font-black animate-pulse'
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}>
                        {sec.daysRemaining} DAYS LEFT
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {sec.name}
                      </h4>
                      <p className="text-xs text-cyan-400 font-mono mt-0.5 truncate">
                        {sec.resourceDomain}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-400 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                      <div>Issuer: <strong className="text-slate-200">{sec.issuer}</strong></div>
                      <div>Owner: <strong className="text-slate-200">{sec.ownerTeam}</strong></div>
                      <div>Last Rotated: <strong className="text-slate-200">{sec.lastRotated}</strong></div>
                      <div>Auto-Renew: <strong className={sec.autoRenewEnabled ? 'text-emerald-400' : 'text-amber-400'}>{sec.autoRenewEnabled ? 'YES' : 'MANUAL'}</strong></div>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500 font-mono">
                      Expires: {formatBangkokDateTime(sec.expiresAt)}
                    </span>
                    <button
                      onClick={() => handleRotateSecret(sec.id)}
                      disabled={rotatingSecretId === sec.id}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-1.5 disabled:opacity-50"
                    >
                      {rotatingSecretId === sec.id ? (
                        <>
                          <Clock className="w-3.5 h-3.5 animate-spin" />
                          <span>Rotating via Vault...</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Rotate Key Now</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
