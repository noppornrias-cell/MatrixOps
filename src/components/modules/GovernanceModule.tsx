import React, { useState } from 'react';
import {
  ShieldCheck,
  Clock,
  Radar,
  Scale,
  UserX,
  FileCheck,
  CheckCircle2,
  AlertOctagon,
  AlertTriangle,
  Play,
  ArrowRight,
  TrendingDown,
  Sparkles,
  Search,
  Filter,
  Check,
  X,
  Database,
  Terminal,
  Activity,
  Layers,
  ChevronDown
} from 'lucide-react';
import {
  IncidentTelemetry,
  ChangeRequestEvaluation,
  OffboardingHandover,
  AuditLog5W1H,
  ImpactSimulationResult
} from '../../types';
import {
  INITIAL_INCIDENTS,
  INITIAL_DEPLOYMENT_LOGS,
  INITIAL_CR_EVALUATIONS,
  INITIAL_OFFBOARDING_HANDOVERS,
  INITIAL_AUDIT_LOGS,
  INITIAL_SERVERS
} from '../../data/mockData';
import { formatBangkokDateTime, formatCurrencyTHB } from '../../utils/formatters';

export const GovernanceModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rca' | 'radar' | 'cab' | 'offboarding' | 'audit'>('rca');
  const [incidents, setIncidents] = useState<IncidentTelemetry[]>(INITIAL_INCIDENTS);
  const [crEvaluations, setCrEvaluations] = useState<ChangeRequestEvaluation[]>(INITIAL_CR_EVALUATIONS);
  const [offboardings, setOffboardings] = useState<OffboardingHandover[]>(INITIAL_OFFBOARDING_HANDOVERS);
  const [auditLogs, setAuditLogs] = useState<AuditLog5W1H[]>(INITIAL_AUDIT_LOGS);

  // Time-Travel Slider timestamp (between 08:00 and 08:30 on 20 Aug 2026)
  const [timelineSliderMinutes, setTimelineSliderMinutes] = useState<number>(18); // 08:18 AM
  const [simulatedService, setSimulatedService] = useState<string>('Loyalty & Points Core Engine');
  const [isSimulatingRadar, setIsSimulatingRadar] = useState<boolean>(false);
  const [radarResult, setRadarResult] = useState<ImpactSimulationResult | null>(null);

  // Audit filter state
  const [auditSearch, setAuditSearch] = useState<string>('');

  // 360 Impact Radar simulation calculation
  const handleRunRadarSimulation = () => {
    setIsSimulatingRadar(true);
    setTimeout(() => {
      setIsSimulatingRadar(false);
      setRadarResult({
        targetServiceId: 'loyalty-core',
        targetServiceName: simulatedService,
        blastRadiusScore: 78,
        affectedServices: [
          'POS Cashier Terminals (850 Stores)',
          'Mobile App Point Balance Widget',
          'SCB Payment Gateway Partner Link',
          'Tier Upgrade Real-time Kafka Topic'
        ],
        estimatedRevenueLossPerHourThb: 380000,
        affectedActiveUsers: 142000,
        recoveryPriority: 'P1',
        automatedMitigations: [
          'Activate Redis Stale-While-Revalidate fallback cache (SLA degradation 15%)',
          'Throttle non-essential batch sync jobs via Kafka Rate Limiter',
          'Reroute traffic to Bangkok Secondary Disaster Recovery Zone'
        ]
      });
    }, 800);
  };

  // Toggle offboarding task
  const handleToggleOffboardingTask = (offboardingId: string, taskId: string) => {
    setOffboardings(prev => prev.map(o => {
      if (o.id === offboardingId) {
        const updatedChecklist = o.checklist.map(chk => {
          if (chk.id === taskId) {
            return {
              ...chk,
              isCompleted: !chk.isCompleted,
              verifiedBy: !chk.isCompleted ? 'Somchai Prasert (Tech Lead)' : undefined,
              completedAt: !chk.isCompleted ? formatBangkokDateTime(new Date().toISOString()) : undefined
            };
          }
          return chk;
        });
        const completedCount = updatedChecklist.filter(c => c.isCompleted).length;
        const completionRatePct = Math.round((completedCount / updatedChecklist.length) * 100);

        return {
          ...o,
          checklist: updatedChecklist,
          completionRatePct,
          isFullySignedOff: completionRatePct === 100
        };
      }
      return o;
    }));
  };

  // Vote on CAB CR
  const handleVoteCab = (crId: string, vote: 'APPROVE' | 'REJECT') => {
    setCrEvaluations(prev => prev.map(cr => {
      if (cr.id === crId) {
        const updatedVotes = cr.cabVotes.map(v => {
          if (v.voter.includes('Somchai')) {
            return { ...v, vote, comments: `Voted ${vote} during Governance review.` };
          }
          return v;
        });
        const allApproved = updatedVotes.every(v => v.vote === 'APPROVE');
        const anyRejected = updatedVotes.some(v => v.vote === 'REJECT');

        return {
          ...cr,
          cabVotes: updatedVotes,
          verdict: anyRejected ? 'REJECTED' : allApproved ? 'APPROVED' : 'UNDER_CAB_REVIEW'
        };
      }
      return cr;
    }));
  };

  const filteredAudits = auditLogs.filter(a => {
    if (!auditSearch.trim()) return true;
    const q = auditSearch.toLowerCase();
    return (
      a.who.toLowerCase().includes(q) ||
      a.what.toLowerCase().includes(q) ||
      a.where.toLowerCase().includes(q) ||
      a.why.toLowerCase().includes(q) ||
      a.how.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Governance Banner Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 border border-slate-800 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Module 05
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Governance, ITIL & Time-Travel RCA Correlator
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Automated correlation between CI/CD code deployments vs incident telemetry, blast-radius radar, CAB change request evaluation, employee offboarding, and 5W1H audit logs.
          </p>
        </div>

        {/* Quick Governance Gauges */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-slate-400">RCA Incidents</div>
            <div className="text-xl font-bold text-white font-mono">{incidents.length}</div>
          </div>
          <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-amber-300">CAB Pending</div>
            <div className="text-xl font-bold text-amber-400 font-mono">
              {crEvaluations.filter(c => c.verdict === 'UNDER_CAB_REVIEW').length}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-center min-w-[90px]">
            <div className="text-[10px] uppercase font-bold text-emerald-300">5W1H Logs</div>
            <div className="text-xl font-bold text-emerald-400 font-mono">{auditLogs.length}</div>
          </div>
        </div>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('rca')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
            activeTab === 'rca'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Time-Travel RCA Correlator</span>
        </button>

        <button
          onClick={() => setActiveTab('radar')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
            activeTab === 'radar'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Radar className="w-4 h-4" />
          <span>360° Blast Radius Impact Radar</span>
        </button>

        <button
          onClick={() => setActiveTab('cab')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
            activeTab === 'cab'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>Human CR vs Bug Evaluation</span>
        </button>

        <button
          onClick={() => setActiveTab('offboarding')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
            activeTab === 'offboarding'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <UserX className="w-4 h-4" />
          <span>Digital Offboarding Handover</span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
            activeTab === 'audit'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>5W1H System Audit Logs ({auditLogs.length})</span>
        </button>
      </div>

      {/* TAB 1: Time-Travel RCA Correlator */}
      {activeTab === 'rca' && (
        <div className="space-y-6">
          {/* Interactive Time-Travel Slider */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  Time-Travel Scrubber: Incident Replay on 20 Aug 2026
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Drag scrubber to correlate CI/CD deployment execution against database connection exhaustion and HTTP 504 spikes.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 font-mono">Timestamp:</span>
                <div className="text-base font-bold font-mono text-cyan-300">
                  08:{String(timelineSliderMinutes).padStart(2, '0')} UTC (15:{String(timelineSliderMinutes).padStart(2, '0')} BKK)
                </div>
              </div>
            </div>

            {/* Slider track */}
            <div className="space-y-2">
              <input
                type="range"
                min={0}
                max={30}
                value={timelineSliderMinutes}
                onChange={e => setTimelineSliderMinutes(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>08:00 (Nominal)</span>
                <span className="text-emerald-400 font-bold">08:14 (Pipeline #1842 Start)</span>
                <span className="text-rose-400 font-bold">08:18 (504 Outage Peak)</span>
                <span className="text-cyan-400 font-bold">08:24 (Auto-Recovered)</span>
                <span>08:30 (Nominal)</span>
              </div>
            </div>

            {/* Dynamic Telemetry Snapshot at Selected Minute */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">Error Rate HTTP 5xx</span>
                <div className={`text-xl font-bold mt-1 ${
                  timelineSliderMinutes >= 16 && timelineSliderMinutes <= 22 ? 'text-rose-400' : 'text-emerald-400'
                }`}>
                  {timelineSliderMinutes >= 16 && timelineSliderMinutes <= 22 ? '4.8%' : '0.01%'}
                </div>
                <span className="text-[10px] text-slate-500 mt-1 block">Baseline: &lt;0.05%</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">Aurora DB Lock Wait</span>
                <div className={`text-xl font-bold mt-1 ${
                  timelineSliderMinutes >= 14 && timelineSliderMinutes <= 20 ? 'text-amber-400' : 'text-cyan-400'
                }`}>
                  {timelineSliderMinutes >= 14 && timelineSliderMinutes <= 20 ? '1,840 ms' : '4 ms'}
                </div>
                <span className="text-[10px] text-slate-500 mt-1 block">AccessExclusiveLock on table</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">Correlated Action</span>
                <div className="text-sm font-bold text-white mt-1">
                  {timelineSliderMinutes < 14
                    ? 'Nominal Traffic'
                    : timelineSliderMinutes <= 16
                    ? 'Deploying #1842 (DDL Index)'
                    : timelineSliderMinutes <= 22
                    ? 'INC-2026-089 (Conn Pool Starvation)'
                    : 'Index created, pool drained'}
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  {timelineSliderMinutes >= 14 && timelineSliderMinutes <= 22 ? 'Direct Cause Confirmed' : 'Stable'}
                </span>
              </div>
            </div>
          </div>

          {/* Detailed Incident Card with Root Cause Analysis */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Verified Outage & Root Cause Analysis (RCA) Ledger
            </h3>
            {incidents.map(inc => (
              <div
                key={inc.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {inc.id}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-rose-500 text-white">
                      {inc.severity}
                    </span>
                    <span className="text-xs font-mono text-cyan-300 font-bold">
                      {inc.affectedService}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <span>MTTR: {inc.resolutionTimeMinutes}m</span>
                    <span>•</span>
                    <span className="text-emerald-400 font-semibold">{inc.status}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white">
                    {inc.title}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <span className="text-slate-400 font-bold block mb-1">Telemetry Metric Peak</span>
                      <span className="text-rose-400 font-mono font-semibold">{inc.metricPeak}</span>
                      <span className="text-slate-500 font-mono block text-[10px] mt-1">Baseline: {inc.baseline}</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <span className="text-slate-400 font-bold block mb-1">Correlated Pipeline</span>
                      <span className="text-cyan-300 font-mono font-semibold">
                        {inc.correlatedDeploymentId || 'None (Infrastructure Anomaly)'}
                      </span>
                      <span className="text-slate-500 font-mono block text-[10px] mt-1">
                        Triggered at {inc.timestamp}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs space-y-1">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Root Cause Analysis Verdict
                  </span>
                  <p className="text-slate-300 leading-relaxed">
                    {inc.rootCauseAnalysis}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: 360° Blast Radius Impact Radar */}
      {activeTab === 'radar' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Simulation Controller */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Radar className="w-4 h-4 text-amber-400" />
                Chaos Blast Radius Simulator
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Simulate catastrophic degradation or outage on any critical microservice to calculate downstream business loss and user impact.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Target Service to Inject Failure</label>
                <select
                  value={simulatedService}
                  onChange={e => setSimulatedService(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2.5 text-xs focus:outline-none focus:border-amber-500"
                >
                  <option value="Loyalty & Points Core Engine">Loyalty & Points Core Engine</option>
                  <option value="IAM & SSO Auth Service">IAM & SSO Auth Service</option>
                  <option value="Redis Sentinel Distributed Lock">Redis Sentinel Distributed Lock</option>
                  <option value="Kafka Broker Cluster BKK">Kafka Broker Cluster BKK</option>
                </select>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                <span className="text-slate-300 font-bold block">Simulation Parameters:</span>
                <div>• Failure Mode: Network partition + OOM Crash</div>
                <div>• Time window: Peak shopping hour (12:00-13:00 ICT)</div>
                <div>• Replicas killed: 100% of primary zone</div>
              </div>

              <button
                onClick={handleRunRadarSimulation}
                disabled={isSimulatingRadar}
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-xs shadow-md transition-colors flex items-center justify-center gap-2"
              >
                {isSimulatingRadar ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin" />
                    <span>Calculating Graph Blast Radius...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Trigger Impact Simulation</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Simulation Output Dashboard */}
          <div className="lg:col-span-2 space-y-4">
            {radarResult ? (
              <div className="p-5 rounded-2xl bg-slate-900 border border-amber-500/40 shadow-xl shadow-amber-950/20 space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      Blast Radius Score: {radarResult.blastRadiusScore} / 100
                    </span>
                    <h3 className="text-base font-bold text-white mt-1">
                      Simulated Failure Impact on: {radarResult.targetServiceName}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-bold uppercase rounded bg-rose-500 text-white font-mono">
                    {radarResult.recoveryPriority} CRITICAL
                  </span>
                </div>

                {/* Financial & User Impact KPIs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/30">
                    <span className="text-rose-300 text-[11px] block font-sans font-semibold">Estimated Revenue Loss Rate</span>
                    <div className="text-xl font-bold text-white mt-1">
                      {formatCurrencyTHB(radarResult.estimatedRevenueLossPerHourThb)} <span className="text-xs font-normal text-rose-300">/ hour</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 text-[11px] block font-sans font-semibold">Affected Active Users</span>
                    <div className="text-xl font-bold text-cyan-300 mt-1">
                      {radarResult.affectedActiveUsers.toLocaleString()} <span className="text-xs font-normal text-slate-400">concurrent</span>
                    </div>
                  </div>
                </div>

                {/* Downstream Cascading Services */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Cascading Degraded Downstream Services
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {radarResult.affectedServices.map((svc, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 flex items-center gap-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{svc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Automated Mitigation Protocols */}
                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2 text-xs">
                  <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Recommended Automated Failover Playbook
                  </span>
                  <ul className="space-y-1 text-slate-300 list-disc list-inside">
                    {radarResult.automatedMitigations.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="p-12 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-500 space-y-2">
                <Radar className="w-10 h-10 mx-auto opacity-30 text-amber-400 animate-pulse" />
                <p className="text-sm font-medium text-slate-400">No simulation active</p>
                <p className="text-xs text-slate-600">Select a target service and run the chaos blast radius simulation.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Human CR vs Bug Evaluation Workspace */}
      {activeTab === 'cab' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <h3 className="text-sm font-bold text-white">
              CAB Evaluation: Human Scope-Creep Change Request (CR) vs Genuine Bug Fix
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Enforces strict engineering governance to prevent scope creep from hijacking sprint velocity while accelerating genuine production bug fixes.
            </p>
          </div>

          <div className="space-y-4">
            {crEvaluations.map(cr => (
              <div
                key={cr.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded bg-slate-800 text-slate-300">
                      {cr.ticketCode}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                      cr.classification === 'SCOPE_CREEP_CR'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}>
                      {cr.classification.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <span className={`px-2.5 py-0.5 text-xs font-bold rounded ${
                    cr.verdict === 'APPROVED'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : cr.verdict === 'REJECTED'
                      ? 'bg-rose-500/20 text-rose-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {cr.verdict.replace(/_/g, ' ')}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white">
                    {cr.title}
                  </h4>
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400 mt-1">
                    <span>Requested by: <strong className="text-slate-200">{cr.requestedBy}</strong></span>
                    <span>Cost: <strong className="text-cyan-400">{cr.costOfChangeHours} hrs</strong></span>
                    <span>SLA Risk: <strong className={cr.slaImpactRisk === 'HIGH' ? 'text-rose-400' : 'text-emerald-400'}>{cr.slaImpactRisk}</strong></span>
                    <span>Biz Value: <strong className="text-slate-200">{formatCurrencyTHB(cr.businessValueThb)}</strong></span>
                  </div>
                </div>

                {/* CAB Votes */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-400 block uppercase">CAB Board Votes</span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {cr.cabVotes.map((vote, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-slate-200">{vote.voter}</span>
                          <span className={`px-1.5 py-0.2 text-[9px] font-bold rounded ${
                            vote.vote === 'APPROVE'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : vote.vote === 'REJECT'
                              ? 'bg-rose-500/20 text-rose-300'
                              : 'bg-slate-800 text-slate-400'
                          }`}>
                            {vote.vote}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">{vote.comments}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Vote Action Buttons */}
                {cr.verdict === 'UNDER_CAB_REVIEW' && (
                  <div className="pt-2 border-t border-slate-800 flex justify-end gap-2 text-xs">
                    <button
                      onClick={() => handleVoteCab(cr.id, 'REJECT')}
                      className="px-3 py-1.5 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300 font-bold border border-rose-500/30"
                    >
                      Reject (Scope Creep)
                    </button>
                    <button
                      onClick={() => handleVoteCab(cr.id, 'APPROVE')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
                    >
                      Approve into Sprint
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Digital Offboarding Handover Checklist */}
      {activeTab === 'offboarding' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <h3 className="text-sm font-bold text-white">
              Zero-Trust IT & Security Offboarding Checklist
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Enforces complete de-provisioning of cloud credentials, VPN tokens, SSH bastion keys, and knowledge transfer.
            </p>
          </div>

          <div className="space-y-4">
            {offboardings.map(offb => (
              <div
                key={offb.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-base">
                        {offb.employeeName} ({offb.employeeNameTh})
                      </span>
                      <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-800 text-slate-300">
                        {offb.id}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">
                      {offb.role} • {offb.department} • Last Day: {offb.lastWorkingDay}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-bold text-cyan-400 font-mono">
                      {offb.completionRatePct}% Completed
                    </div>
                    <div className="w-32 bg-slate-800 rounded-full h-1.5 mt-1 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full ${offb.isFullySignedOff ? 'bg-emerald-500' : 'bg-cyan-500'}`}
                        style={{ width: `${offb.completionRatePct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Checklist Items */}
                <div className="space-y-2">
                  {offb.checklist.map(chk => (
                    <div
                      key={chk.id}
                      onClick={() => handleToggleOffboardingTask(offb.id, chk.id)}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between gap-3 text-xs transition-colors ${
                        chk.isCompleted
                          ? 'bg-slate-950/60 border-emerald-500/30 text-slate-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                          chk.isCompleted
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                            : 'border-slate-700 bg-slate-800'
                        }`}>
                          {chk.isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <div className={`font-semibold ${chk.isCompleted ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                            {chk.task}
                          </div>
                          <span className="text-[10px] uppercase font-mono text-slate-500">
                            {chk.category.replace(/_/g, ' ')}
                          </span>
                        </div>
                      </div>

                      {chk.verifiedBy && (
                        <div className="text-right text-[10px] font-mono text-emerald-400">
                          Verified by {chk.verifiedBy.split(' ')[0]}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: 5W1H System Audit Logs */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-cyan-400" />
                5W1H Immutable Compliance & Security Audit Trail
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Who, What, When, Where, Why, and How tracking for all administrative operations.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={auditSearch}
                onChange={e => setAuditSearch(e.target.value)}
                placeholder="Filter 5W1H logs..."
                className="bg-slate-800 text-slate-100 text-xs border border-slate-700 rounded-lg px-3 py-1.5 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredAudits.map(log => (
              <div
                key={log.id}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md space-y-3 text-xs"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-cyan-400">{log.id}</span>
                    <span className="text-slate-400">•</span>
                    <span className="font-semibold text-white">{log.what}</span>
                  </div>
                  <span className="font-mono text-slate-400 text-[11px]">{log.when}</span>
                </div>

                {/* 5W1H Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 text-[11px] font-mono">
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-850">
                    <span className="text-slate-500 block text-[10px]">WHO:</span>
                    <span className="text-slate-200">{log.who}</span>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-850">
                    <span className="text-slate-500 block text-[10px]">WHERE:</span>
                    <span className="text-cyan-300">{log.where}</span>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-850">
                    <span className="text-slate-500 block text-[10px]">HOW:</span>
                    <span className="text-slate-200">{log.how}</span>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px]">
                  <span className="text-slate-400 font-bold block mb-0.5">WHY (Justification):</span>
                  <span className="text-slate-300">{log.why}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
