export function formatBangkokDateTime(dateStringOrIso: string): string {
  try {
    const date = new Date(dateStringOrIso);
    if (isNaN(date.getTime())) return dateStringOrIso;
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Bangkok',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date) + ' (ICT)';
  } catch {
    return dateStringOrIso;
  }
}

export function formatBangkokDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Bangkok',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date);
  } catch {
    return dateString;
  }
}

export function calculateBlockerAging(blockedSinceIso?: string): {
  days: number;
  hours: number;
  minutes: number;
  totalHours: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  formattedString: string;
} {
  if (!blockedSinceIso) {
    return { days: 0, hours: 0, minutes: 0, totalHours: 0, severity: 'low', formattedString: '0h' };
  }

  const now = new Date('2026-08-20T12:20:00Z').getTime(); // Synchronized to context timestamp
  const blockedTime = new Date(blockedSinceIso).getTime();
  const diffMs = Math.max(0, now - blockedTime);

  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const totalHours = Math.floor(totalMinutes / 60);
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;

  let severity: 'low' | 'medium' | 'high' | 'critical' = 'low';
  if (totalHours > 72) {
    severity = 'critical';
  } else if (totalHours > 24) {
    severity = 'high';
  } else if (totalHours > 8) {
    severity = 'medium';
  }

  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0 || days > 0) parts.push(`${hours}h`);
  parts.push(`${minutes}m`);

  return {
    days,
    hours,
    minutes,
    totalHours,
    severity,
    formattedString: parts.join(' ')
  };
}

export function calculateWorkingDaysInMonth(
  year: number,
  monthIndex: number, // 0-indexed (e.g. 7 = August)
  holidays: { date: string }[]
): {
  totalCalendarDays: number;
  weekendDays: number;
  officialHolidaysCount: number;
  companyOffdaysCount: number;
  netWorkingDays: number;
} {
  const startDate = new Date(Date.UTC(year, monthIndex, 1));
  const endDate = new Date(Date.UTC(year, monthIndex + 1, 0));
  const totalCalendarDays = endDate.getUTCDate();

  let weekendDays = 0;
  let officialHolidaysCount = 0;
  let companyOffdaysCount = 0;

  const holidayDateSet = new Set(holidays.map(h => h.date));

  for (let d = 1; d <= totalCalendarDays; d++) {
    const current = new Date(Date.UTC(year, monthIndex, d));
    const dayOfWeek = current.getUTCDay(); // 0 = Sun, 6 = Sat
    const isoString = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    if (isWeekend) {
      weekendDays++;
    } else if (holidayDateSet.has(isoString)) {
      officialHolidaysCount++;
    }
  }

  const netWorkingDays = Math.max(0, totalCalendarDays - weekendDays - officialHolidaysCount - companyOffdaysCount);

  return {
    totalCalendarDays,
    weekendDays,
    officialHolidaysCount,
    companyOffdaysCount,
    netWorkingDays
  };
}

export function formatCurrencyTHB(amount: number): string {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0
  }).format(amount);
}
