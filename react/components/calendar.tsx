import { useId, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import {
  formatFullDateLabel,
  formatIsoDate,
  formatMonthLabel,
  getMonthCells,
  isValidCalendarDate,
  type CalendarMonth,
} from '../utils/calendarDate';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;

function currentUtcToday(): { iso: string; month: CalendarMonth } {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth() + 1;
  const day = now.getUTCDate();
  return { iso: formatIsoDate(year, month, day), month: { year, month } };
}

export type CalendarProps = {
  month?: CalendarMonth;
  defaultMonth?: CalendarMonth;
  selectedDate?: string | null;
  defaultSelectedDate?: string | null;
  today?: string;
  minDate?: string | null;
  onMonthChange?: (month: CalendarMonth) => void;
  onSelect?: (isoDate: string) => void;
  showYearNavigation?: boolean;
  compact?: boolean;
  navigationEnd?: ReactNode;
  initialFocusRef?: RefObject<HTMLButtonElement | null>;
  className?: string;
  style?: CSSProperties;
};

export function Calendar({
  month: controlledMonth,
  defaultMonth,
  selectedDate: controlledSelected,
  defaultSelectedDate = null,
  today,
  minDate = null,
  onMonthChange,
  onSelect,
  showYearNavigation = true,
  compact = false,
  navigationEnd,
  initialFocusRef,
  className = '',
  style,
}: CalendarProps) {
  const fallbackToday = currentUtcToday();
  const resolvedToday = today ?? fallbackToday.iso;
  const [internalMonth, setInternalMonth] = useState<CalendarMonth>(() => defaultMonth ?? fallbackToday.month);
  const [internalSelected, setInternalSelected] = useState<string | null>(defaultSelectedDate);

  const activeMonth = controlledMonth ?? internalMonth;
  const activeSelected = controlledSelected !== undefined ? controlledSelected : internalSelected;

  if (!isValidCalendarDate(activeMonth.year, activeMonth.month, 1)) return null;

  const { year, month: monthNumber } = activeMonth;
  const cells = getMonthCells(year, monthNumber);
  const monthPrefix = `${String(year).padStart(4, '0')}-${String(monthNumber).padStart(2, '0')}`;
  const requestedFocusDate = activeSelected?.slice(0, 7) === monthPrefix ? activeSelected : resolvedToday;
  const safeFocusDate = requestedFocusDate?.slice(0, 7) === monthPrefix
    && (!minDate || requestedFocusDate >= minDate)
    ? requestedFocusDate
    : null;

  const setMonth = (next: CalendarMonth) => {
    if (controlledMonth === undefined) setInternalMonth(next);
    onMonthChange?.(next);
  };

  const changeMonth = (delta: number) => {
    let nextYear = year;
    let nextMonth = monthNumber + delta;
    if (nextMonth < 1) {
      nextYear -= 1;
      nextMonth = 12;
    } else if (nextMonth > 12) {
      nextYear += 1;
      nextMonth = 1;
    }
    if (isValidCalendarDate(nextYear, nextMonth, 1)) setMonth({ year: nextYear, month: nextMonth });
  };

  const moveYear = (delta: number) => {
    const nextYear = year + delta;
    if (isValidCalendarDate(nextYear, monthNumber, 1)) setMonth({ year: nextYear, month: monthNumber });
  };

  const handleSelectDate = (value: string) => {
    if (controlledSelected === undefined) setInternalSelected(value);
    onSelect?.(value);
  };

  const label = formatMonthLabel(year, monthNumber);

  return (
    <div className={`mila-calendar ${className}`.trim()} style={style}>
      <div className="mila-calendar-nav">
        {showYearNavigation && (
          <button
            type="button"
            disabled={year === 1}
            className="mila-calendar-nav-btn"
            aria-label="Previous year"
            onClick={() => moveYear(-1)}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9.5 3.5L5 8l4.5 4.5" />
              <path d="M13 3.5L8.5 8 13 12.5" />
            </svg>
          </button>
        )}
        <button
          type="button"
          disabled={year === 1 && monthNumber === 1}
          className="mila-calendar-nav-btn"
          aria-label="Previous month"
          onClick={() => changeMonth(-1)}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 3.5L5.5 8 10 12.5" />
          </svg>
        </button>
        <span className="mila-calendar-title" aria-live="polite">{label}</span>
        <button
          type="button"
          disabled={year === 9999 && monthNumber === 12}
          className="mila-calendar-nav-btn"
          aria-label="Next month"
          onClick={() => changeMonth(1)}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 3.5L10.5 8 6 12.5" />
          </svg>
        </button>
        {showYearNavigation && (
          <button
            type="button"
            disabled={year === 9999}
            className="mila-calendar-nav-btn"
            aria-label="Next year"
            onClick={() => moveYear(1)}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6.5 3.5L11 8l-4.5 4.5" />
              <path d="M3 3.5L7.5 8 3 12.5" />
            </svg>
          </button>
        )}
        {navigationEnd}
      </div>

      <div className="mila-calendar-grid" role="grid" aria-label={label}>
        {WEEKDAYS.map(day => (
          <span key={day} title={day} aria-label={day} role="columnheader" className="mila-calendar-weekday">
            {day[0]}
          </span>
        ))}
        {cells.map((day, index) => {
          if (day === null) return <span key={`empty-${index}`} aria-hidden="true" />;
          const value = formatIsoDate(year, monthNumber, day);
          const isToday = value === resolvedToday;
          const selected = value === activeSelected;
          return (
            <button
              key={day}
              ref={value === safeFocusDate ? initialFocusRef : undefined}
              type="button"
              role="gridcell"
              disabled={Boolean(minDate && value < minDate)}
              data-today={isToday ? 'true' : undefined}
              aria-pressed={selected}
              aria-label={`${formatFullDateLabel(year, monthNumber, day)}${isToday ? ', today' : ''}`}
              className={`mila-calendar-day ${compact ? 'mila-calendar-day-compact' : ''}`.trim()}
              onClick={() => handleSelectDate(value)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const pad2 = (value: number) => String(value).padStart(2, '0');

export type TimeFieldsProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  idPrefix?: string;
  compact?: boolean;
  use24HourTime?: boolean;
  className?: string;
};

export function TimeFields({
  value,
  defaultValue = '09:00',
  onChange,
  onClear,
  idPrefix,
  compact = false,
  use24HourTime = false,
  className = '',
}: TimeFieldsProps) {
  const autoPrefix = useId();
  const prefix = idPrefix || autoPrefix;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const hasTime = typeof currentValue === 'string' && /^\d{1,2}:\d{2}$/.test(currentValue.trim());

  const [rawHour, rawMinute] = hasTime ? currentValue.trim().split(':').map(Number) : [9, 0];
  const hour = Number.isInteger(rawHour) && rawHour >= 0 && rawHour <= 23 ? rawHour : 9;
  const minute = Number.isInteger(rawMinute) && rawMinute >= 0 && rawMinute <= 59 ? rawMinute : 0;
  const hour12 = hour % 12 || 12;
  const period = hour < 12 ? 'AM' : 'PM';
  const minuteChoices = [...new Set([...Array.from({ length: 12 }, (_, index) => index * 5), minute])]
    .sort((left, right) => left - right);

  const commit = (next: string) => {
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  const update12 = (nextHour: number, nextMinute: number, nextPeriod: string) => {
    const valueHour = (nextHour % 12) + (nextPeriod === 'PM' ? 12 : 0);
    commit(`${pad2(valueHour)}:${pad2(nextMinute)}`);
  };

  const update24 = (nextHour: number, nextMinute: number) => {
    commit(`${pad2(nextHour)}:${pad2(nextMinute)}`);
  };

  const hourOptions = use24HourTime
    ? Array.from({ length: 24 }, (_, index) => index)
    : [12, ...Array.from({ length: 11 }, (_, index) => index + 1)];

  return (
    <div className={`mila-time-fields ${className}`.trim()}>
      <select
        id={`${prefix}-hour`}
        aria-label="Hour"
        value={hasTime ? String(use24HourTime ? hour : hour12) : ''}
        onChange={event => {
          const raw = event.currentTarget.value;
          if (!raw) return;
          const nextHour = Number(raw);
          if (use24HourTime) update24(nextHour, minute);
          else update12(nextHour, minute, period);
        }}
        className={`mila-select mila-time-select ${compact ? 'mila-btn-sm' : ''}`.trim()}
      >
        {!hasTime && <option value="" disabled>--</option>}
        {hourOptions.map(option => <option key={option} value={String(option)}>{pad2(option)}</option>)}
      </select>

      <select
        id={`${prefix}-minute`}
        aria-label="Minute"
        value={hasTime ? String(minute) : ''}
        onChange={event => {
          const raw = event.currentTarget.value;
          if (!raw) return;
          const nextMinute = Number(raw);
          if (use24HourTime) update24(hour, nextMinute);
          else update12(hour12, nextMinute, period);
        }}
        className={`mila-select mila-time-select ${compact ? 'mila-btn-sm' : ''}`.trim()}
      >
        {!hasTime && <option value="" disabled>--</option>}
        {minuteChoices.map(option => <option key={option} value={String(option)}>{pad2(option)}</option>)}
      </select>

      {!use24HourTime && (
        <select
          id={`${prefix}-period`}
          aria-label="AM or PM"
          value={hasTime ? period : ''}
          onChange={event => {
            const raw = event.currentTarget.value;
            if (raw) update12(hour12, minute, raw);
          }}
          className={`mila-select mila-time-select ${compact ? 'mila-btn-sm' : ''}`.trim()}
        >
          {!hasTime && <option value="" disabled>--</option>}
          <option value="AM">AM</option>
          <option value="PM">PM</option>
        </select>
      )}

      {onClear && (
        <button
          type="button"
          disabled={!hasTime}
          className="mila-btn-link mila-time-clear"
          onClick={() => {
            if (!isControlled) setInternalValue('');
            onClear();
          }}
        >
          Clear time
        </button>
      )}
    </div>
  );
}
