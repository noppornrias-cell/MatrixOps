import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Users,
  Clock,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Info,
  Building,
  UserCheck,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Sliders,
  Award
} from 'lucide-react';
import { TeamMember, ThailandHoliday } from '../../types';
import { THAILAND_HOLIDAYS_2026, INITIAL_TEAM_MEMBERS } from '../../data/mockData';
import { calculateWorkingDaysInMonth, formatBangkokDate } from '../../utils/formatters';

export const CapacityModule: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedMonth, setSelectedMonth] = useState<number>(7); // 7 = August (0-indexed)
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(INITIAL_TEAM_MEMBERS);
  const [holidays, setHolidays] = useState<ThailandHoliday[]>(THAILAND_HOLIDAYS_2026);
  const [selectedSquad, setSelectedSquad] = useState<string>('ALL');
  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [showAddLeaveModal, setShowAddLeaveModal] = useState<boolean>(false);
  const [targetMemberId, setTargetMemberId] = useState<string>('');
  const [leaveDateInput, setLeaveDateInput] = useState<string>('2026-08-26');

  // Month names
  const monthNames = [
    'January (มกราคม)', 'February (กุมภาพันธ์)', 'March (มีนาคม)', 'April (เมษายน)',
    'May (พฤษภาคม)', 'June (มิถุนายน)', 'July (กรกฎาคม)', 'August (สิงหาคม)',
    'September (กันยายน)', 'October (ตุลาคม)', 'November (พฤศจิกายน)', 'December (ธันวาคม)'
  ];

  // Calculate calendar metrics for selected month
  const monthDaysCount = new Date(Date.UTC(selectedYear, selectedMonth + 1, 0)).getUTCDate();
  
  // Holidays falling in the current month
  const currentMonthHolidays = holidays.filter(h => {
    const d = new Date(h.date);
    return d.getUTCFullYear() === selectedYear && d.getUTCMonth() === selectedMonth;
  });

  const {
    totalCalendarDays,
    weekendDays,
    officialHolidaysCount,
    netWorkingDays
  } = calculateWorkingDaysInMonth(selectedYear, selectedMonth, currentMonthHolidays);

  // Filter squad / roles
  const squads = Array.from(new Set(teamMembers.map(m => m.team)));
  const roles = Array.from(new Set(teamMembers.map(m => m.role)));

  const filteredMembers = teamMembers.filter(m => {
    if (selectedSquad !== 'ALL' && m.team !== selectedSquad) return false;
    if (selectedRole !== 'ALL' && m.role !== selectedRole) return false;
    return true;
  });

  // Calculate total squad manpower
  const totalNetManpowerHours = filteredMembers.reduce((acc, member) => {
    // Count personal leaves in this month
    const leavesInMonth = member.leaveDays.filter(ld => {
      const d = new Date(ld);
      return d.getUTCFullYear() === selectedYear && d.getUTCMonth() === selectedMonth;
    }).length;

    const memberWorkingDays = Math.max(0, netWorkingDays - leavesInMonth);
    return acc + (memberWorkingDays * member.baseCapacityHoursPerDay);
  }, 0);

  const totalAssignedPoints = filteredMembers.reduce((acc, m) => acc + m.assignedPoints, 0);
  const totalMaxPoints = filteredMembers.reduce((acc, m) => acc + m.maxPoints, 0);
  const overallCapacityUtilizationPct = Math.round((totalAssignedPoints / (totalMaxPoints || 1)) * 100);

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(prev => prev - 1);
    } else {
      setSelectedMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(prev => prev + 1);
    } else {
      setSelectedMonth(prev => prev + 1);
    }
  };

  const handleAddLeave = () => {
    if (!targetMemberId || !leaveDateInput) return;
    setTeamMembers(prev => prev.map(m => {
      if (m.id === targetMemberId) {
        if (m.leaveDays.includes(leaveDateInput)) return m;
        return {
          ...m,
          leaveDays: [...m.leaveDays, leaveDateInput]
        };
      }
      return m;
    }));
    setShowAddLeaveModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Thailand Calendar Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-slate-800 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30">
              Module 01
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              Team Workload & Thailand Working Calendar Heatmap
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time Net Manpower calculation factoring in official Thai statutory holidays, company hackathons, and personal PTO.
          </p>
        </div>

        {/* Month Selector Controls */}
        <div className="flex items-center gap-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700">
          <button
            onClick={handlePrevMonth}
            className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Previous Month"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="px-3 text-center min-w-[200px]">
            <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
              {selectedYear}
            </div>
            <div className="text-sm font-bold text-white">
              {monthNames[selectedMonth]}
            </div>
          </div>
          <button
            onClick={handleNextMonth}
            className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Next Month"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* KPI Cards: Net Manpower, Working Days, Statutory Holidays, Utilization */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Net Manpower Hours */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Total Net Manpower</span>
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white font-mono">
            {totalNetManpowerHours.toLocaleString()} <span className="text-sm font-normal text-slate-400">hrs</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Across {filteredMembers.length} active squad members (8h/day base)
          </p>
        </div>

        {/* Thailand Net Working Days */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Net Working Days</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CalendarIcon className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono">
            {netWorkingDays} <span className="text-sm font-normal text-slate-400">days</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {totalCalendarDays} days total - {weekendDays} weekends - {officialHolidaysCount} Thai holidays
          </p>
        </div>

        {/* Thai Statutory Holidays this Month */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Thai Holidays & Off-days</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Building className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-300 font-mono">
            {currentMonthHolidays.length} <span className="text-sm font-normal text-slate-400">events</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {currentMonthHolidays.length > 0
              ? currentMonthHolidays.map(h => h.nameEn.split(' ')[0]).join(', ')
              : 'Standard work month'}
          </p>
        </div>

        {/* Squad Capacity Burn Load */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Sprint Capacity Load</span>
            <div className={`p-2 rounded-lg border ${
              overallCapacityUtilizationPct > 95
                ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
            }`}>
              <Sliders className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <div className={`text-2xl font-black font-mono ${
              overallCapacityUtilizationPct > 100
                ? 'text-rose-400'
                : overallCapacityUtilizationPct > 85
                ? 'text-amber-400'
                : 'text-cyan-400'
            }`}>
              {overallCapacityUtilizationPct}%
            </div>
            <span className="text-xs text-slate-400 font-mono">
              ({totalAssignedPoints} / {totalMaxPoints} SP)
            </span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
            <div
              className={`h-1.5 rounded-full ${
                overallCapacityUtilizationPct > 100
                  ? 'bg-rose-500'
                  : overallCapacityUtilizationPct > 85
                  ? 'bg-amber-500'
                  : 'bg-cyan-500'
              }`}
              style={{ width: `${Math.min(100, overallCapacityUtilizationPct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Thai Statutory Holidays & Company Off-days List for the Active Month */}
      {currentMonthHolidays.length > 0 && (
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-slate-200">
                Official Thailand Statutory Holidays & Corporate Observances in {monthNames[selectedMonth]}
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono">Timezone: ICT (UTC+7)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentMonthHolidays.map((holiday, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border flex items-start gap-3 ${
                  holiday.type === 'company_offday'
                    ? 'bg-indigo-950/30 border-indigo-500/30'
                    : 'bg-slate-800/40 border-slate-700/60'
                }`}
              >
                <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-center shrink-0 min-w-[54px]">
                  <div className="text-[10px] uppercase font-bold text-slate-400 font-mono">
                    {new Date(holiday.date).toLocaleString('en-US', { month: 'short' })}
                  </div>
                  <div className="text-base font-black text-white font-mono">
                    {new Date(holiday.date).getUTCDate()}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-100 truncate">
                      {holiday.nameEn}
                    </h4>
                    <span className={`px-1.5 py-0.2 text-[9px] uppercase font-bold rounded ${
                      holiday.type === 'company_offday'
                        ? 'bg-indigo-500/20 text-indigo-300'
                        : 'bg-purple-500/20 text-purple-300'
                    }`}>
                      {holiday.type === 'company_offday' ? 'Company Event' : 'Public Holiday'}
                    </span>
                  </div>
                  <div className="text-xs text-cyan-300 font-medium mt-0.5">
                    {holiday.nameTh}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {holiday.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter and Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-medium">Filters:</span>
          {/* Squad select */}
          <select
            value={selectedSquad}
            onChange={e => setSelectedSquad(e.target.value)}
            className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Squads ({teamMembers.length})</option>
            {squads.map(sq => (
              <option key={sq} value={sq}>{sq}</option>
            ))}
          </select>

          {/* Role select */}
          <select
            value={selectedRole}
            onChange={e => setSelectedRole(e.target.value)}
            className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Roles</option>
            {roles.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <button
          onClick={() => {
            setTargetMemberId(filteredMembers[0]?.id || '');
            setShowAddLeaveModal(true);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-md transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Record Personal Leave / PTO</span>
        </button>
      </div>

      {/* Workload Calendar Heatmap Matrix */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white">
              Daily Capacity Heatmap Matrix ({monthNames[selectedMonth]} {selectedYear})
            </h3>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/40 border border-emerald-500/60" /> Available (8h)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-purple-900/60 border border-purple-500/50" /> Thai Holiday
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500/40 border border-amber-500/60" /> PTO / Leave
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-800 border border-slate-700" /> Weekend
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
                <th className="p-3 sticky left-0 z-20 bg-slate-950 min-w-[220px] font-semibold">
                  Team Member / Role
                </th>
                <th className="p-2 text-center min-w-[70px] font-semibold">
                  Net Days
                </th>
                <th className="p-2 text-center min-w-[70px] font-semibold">
                  Net Hrs
                </th>
                <th className="p-2 text-center min-w-[100px] font-semibold">
                  Sprint Load
                </th>
                {/* Days of Month columns */}
                {Array.from({ length: monthDaysCount }, (_, i) => i + 1).map(day => {
                  const dayDate = new Date(Date.UTC(selectedYear, selectedMonth, day));
                  const dayOfWeek = dayDate.getUTCDay();
                  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
                  const isoString = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const isHoliday = holidays.some(h => h.date === isoString);

                  return (
                    <th
                      key={day}
                      className={`p-1.5 text-center min-w-[28px] font-mono text-[10px] border-l border-slate-800/60 ${
                        isHoliday
                          ? 'bg-purple-950/40 text-purple-300 font-bold'
                          : isWeekend
                          ? 'bg-slate-900/90 text-slate-500'
                          : 'text-slate-300'
                      }`}
                    >
                      <div>{['Su','Mo','Tu','We','Th','Fr','Sa'][dayOfWeek]}</div>
                      <div className="text-xs font-bold mt-0.5">{day}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredMembers.map(member => {
                const leavesInMonth = member.leaveDays.filter(ld => {
                  const d = new Date(ld);
                  return d.getUTCFullYear() === selectedYear && d.getUTCMonth() === selectedMonth;
                });
                const memberWorkingDays = Math.max(0, netWorkingDays - leavesInMonth.length);
                const memberNetHours = memberWorkingDays * member.baseCapacityHoursPerDay;
                const loadPct = Math.round((member.assignedPoints / member.maxPoints) * 100);

                return (
                  <tr key={member.id} className="hover:bg-slate-850/60 transition-colors">
                    {/* Fixed Member Column */}
                    <td className="p-3 sticky left-0 z-10 bg-slate-900 flex items-center gap-2.5 border-r border-slate-800">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-700 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-100 truncate text-xs">
                          {member.name}
                        </div>
                        <div className="text-[10px] text-cyan-400 font-mono truncate">
                          {member.role} • {member.team.split(' ')[0]}
                        </div>
                      </div>
                    </td>

                    {/* Net Days */}
                    <td className="p-2 text-center font-mono font-bold text-slate-200">
                      {memberWorkingDays}d
                    </td>

                    {/* Net Hours */}
                    <td className="p-2 text-center font-mono font-bold text-cyan-400">
                      {memberNetHours}h
                    </td>

                    {/* Sprint Load Progress */}
                    <td className="p-2 text-center">
                      <div className="text-[11px] font-mono font-semibold">
                        <span className={loadPct > 100 ? 'text-rose-400 font-bold' : loadPct > 85 ? 'text-amber-400' : 'text-emerald-400'}>
                          {loadPct}%
                        </span>
                        <span className="text-slate-500 text-[10px] ml-1">({member.assignedPoints}pt)</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1 mt-1 overflow-hidden">
                        <div
                          className={`h-1 rounded-full ${loadPct > 100 ? 'bg-rose-500' : loadPct > 85 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                          style={{ width: `${Math.min(100, loadPct)}%` }}
                        />
                      </div>
                    </td>

                    {/* Days Cells */}
                    {Array.from({ length: monthDaysCount }, (_, i) => i + 1).map(day => {
                      const dayDate = new Date(Date.UTC(selectedYear, selectedMonth, day));
                      const dayOfWeek = dayDate.getUTCDay();
                      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
                      const isoString = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                      
                      const holiday = holidays.find(h => h.date === isoString);
                      const isLeave = member.leaveDays.includes(isoString);

                      if (holiday) {
                        return (
                          <td
                            key={day}
                            className="p-1 text-center border-l border-slate-800/40 bg-purple-950/30 text-purple-400 font-mono text-[10px]"
                            title={`${holiday.nameEn} (${holiday.nameTh})`}
                          >
                            TH
                          </td>
                        );
                      }

                      if (isLeave) {
                        return (
                          <td
                            key={day}
                            className="p-1 text-center border-l border-slate-800/40 bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold"
                            title="Personal Leave / PTO"
                          >
                            PTO
                          </td>
                        );
                      }

                      if (isWeekend) {
                        return (
                          <td
                            key={day}
                            className="p-1 text-center border-l border-slate-800/40 bg-slate-950/60 text-slate-700 font-mono text-[10px]"
                          >
                            -
                          </td>
                        );
                      }

                      return (
                        <td
                          key={day}
                          className="p-1 text-center border-l border-slate-800/40 bg-emerald-950/20 text-emerald-400 font-mono text-[10px]"
                        >
                          8h
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Leave Modal */}
      {showAddLeaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-cyan-400" />
                Record Member PTO / Personal Leave
              </h3>
              <button
                onClick={() => setShowAddLeaveModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Select Squad Member</label>
                <select
                  value={targetMemberId}
                  onChange={e => setTargetMemberId(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2.5 text-xs focus:outline-none focus:border-cyan-500"
                >
                  {teamMembers.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.nameTh}) — {m.role}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Leave Date (YYYY-MM-DD)</label>
                <input
                  type="date"
                  value={leaveDateInput}
                  onChange={e => setLeaveDateInput(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl p-2.5 text-xs focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setShowAddLeaveModal(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleAddLeave}
                className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md"
              >
                Save Leave Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
