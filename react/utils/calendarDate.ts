const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const fullDateFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: 'full', timeZone: 'UTC' });
const monthFormatter = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric', timeZone: 'UTC' });

export interface CalendarMonth {
  year: number;
  month: number;
}

export function isValidCalendarDate(year: number, month: number, day: number): boolean {
  if (!Number.isInteger(year) || year < 1 || year > 9999
      || !Number.isInteger(month) || month < 1 || month > 12
      || !Number.isInteger(day) || day < 1 || day > 31) return false;
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function parseCalendarDate(value: unknown): { year: number; month: number; day: number } | null {
  if (typeof value !== 'string') return null;
  const match = DATE_PATTERN.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return isValidCalendarDate(year, month, day) ? { year, month, day } : null;
}

export function utcCalendarDate(year: number, month: number, day: number): Date | null {
  if (!isValidCalendarDate(year, month, day)) return null;
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  return date;
}

export function formatIsoDate(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function formatMonthLabel(year: number, month: number): string {
  const date = utcCalendarDate(year, month, 1);
  return date ? monthFormatter.format(date) : '';
}

export function formatFullDateLabel(year: number, month: number, day: number): string {
  const date = utcCalendarDate(year, month, day);
  return date ? fullDateFormatter.format(date) : '';
}

export function getMonthCells(year: number, month: number): Array<number | null> {
  const firstDay = utcCalendarDate(year, month, 1);
  if (!firstDay) return [];
  const lastDay = new Date(0);
  lastDay.setUTCHours(0, 0, 0, 0);
  lastDay.setUTCFullYear(year, month, 0);
  return [
    ...Array<null>(firstDay.getUTCDay()).fill(null),
    ...Array.from({ length: lastDay.getUTCDate() }, (_, index) => index + 1),
  ];
}
