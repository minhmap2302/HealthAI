import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';

const MONTH_LABELS_VI = [
  'Tháng 1',
  'Tháng 2',
  'Tháng 3',
  'Tháng 4',
  'Tháng 5',
  'Tháng 6',
  'Tháng 7',
  'Tháng 8',
  'Tháng 9',
  'Tháng 10',
  'Tháng 11',
  'Tháng 12'
] as const;

const WEEKDAY_LABELS_VI = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] as const;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(year: number, month1Based: number): number {
  if (month1Based === 2) return isLeapYear(year) ? 29 : 28;
  if ([4, 6, 9, 11].includes(month1Based)) return 30;
  return 31;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function formatIsoDate(year: number, month1Based: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${pad2(month1Based)}-${pad2(day)}`;
}

export function isoToDisplayDdMmYyyy(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return '';
  return `${m[3]}/${m[2]}/${m[1]}`;
}

/**
 * Computes the latest eligible birth date (YYYY-MM-DD) for 18+ policy
 * in local calendar terms. Backend remains authoritative.
 */
export function getMaxAdultBirthDateIso(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear() - 18;
  const month = referenceDate.getMonth() + 1;
  const maxDayInMonth = getDaysInMonth(year, month);
  const day = Math.min(referenceDate.getDate(), maxDayInMonth);
  return formatIsoDate(year, month, day);
}

export interface ParsedDateResult {
  iso: string | null;
  error: string | null;
  complete: boolean;
}

/**
 * Parses DD/MM/YYYY (primary Vietnamese format) or canonical YYYY-MM-DD
 * with strict leap-year and calendar day validation.
 */
export function parseDateInputToIso(raw: string): ParsedDateResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { iso: null, error: null, complete: false };
  }

  let day: number;
  let month: number;
  let year: number;

  const dmyMatch = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(trimmed);
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);

  if (dmyMatch) {
    day = Number(dmyMatch[1]);
    month = Number(dmyMatch[2]);
    year = Number(dmyMatch[3]);
  } else if (isoMatch) {
    year = Number(isoMatch[1]);
    month = Number(isoMatch[2]);
    day = Number(isoMatch[3]);
  } else {
    return {
      iso: null,
      error: 'Định dạng ngày không hợp lệ. Vui lòng nhập theo DD/MM/YYYY (ví dụ: 15/06/1994).',
      complete: false
    };
  }

  if (year < 1900 || year > 2100) {
    return {
      iso: null,
      error: 'Năm sinh không hợp lệ. Vui lòng nhập năm từ 1900 đến hiện tại.',
      complete: true
    };
  }

  if (month < 1 || month > 12) {
    return {
      iso: null,
      error: 'Tháng không hợp lệ (chỉ từ 01 đến 12).',
      complete: true
    };
  }

  const maxDay = getDaysInMonth(year, month);
  if (day < 1 || day > maxDay) {
    return {
      iso: null,
      error: `Ngày không tồn tại trên lịch (Tháng ${month}/${year} chỉ có tối đa ${maxDay} ngày).`,
      complete: true
    };
  }

  return {
    iso: formatIsoDate(year, month, day),
    error: null,
    complete: true
  };
}

export interface CaloVietDatePickerProps {
  id: string;
  name?: string;
  value: string;
  onChange: (isoDate: string) => void;
  onValidationChange?: (errorMessage: string | null) => void;
  minDate?: string;
  maxDate?: string;
  disabled?: boolean;
  hasError?: boolean;
  ariaDescribedBy?: string;
  placeholder?: string;
}

function parseIsoParts(iso?: string): { year: number; month: number; day: number } | null {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  return { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) };
}

/**
 * Shared CaloViet Date Picker (CDL v1.3 — Health Bento Space, zero external dependencies).
 * Supports both direct DD/MM/YYYY keyboard entry and custom accessible calendar popup
 * with fast month/year dropdowns for historical birth years.
 * Always emits canonical ISO YYYY-MM-DD for API contracts.
 */
export function CaloVietDatePicker({
  id,
  name,
  value,
  onChange,
  onValidationChange,
  minDate = '1920-01-01',
  maxDate,
  disabled = false,
  hasError = false,
  ariaDescribedBy,
  placeholder = 'DD/MM/YYYY'
}: CaloVietDatePickerProps) {
  const [textValue, setTextValue] = useState<string>(() => isoToDisplayDdMmYyyy(value));
  const [localError, setLocalError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const minParts = parseIsoParts(minDate) ?? { year: 1920, month: 1, day: 1 };
  const maxParts = parseIsoParts(maxDate) ?? {
    year: new Date().getFullYear(),
    month: 12,
    day: 31
  };

  const initialView = useMemo(() => {
    const selected = parseIsoParts(value);
    if (selected) return { year: selected.year, month: selected.month };
    return { year: maxParts.year, month: maxParts.month };
  }, [value, maxParts.year, maxParts.month]);

  const [viewYear, setViewYear] = useState<number>(initialView.year);
  const [viewMonth, setViewMonth] = useState<number>(initialView.month);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const dayButtonRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  // Synchronize controlled external ISO value changes (e.g. reset or form sync)
  useEffect(() => {
    if (value) {
      const formatted = isoToDisplayDdMmYyyy(value);
      if (formatted) {
        setTextValue(formatted);
        setLocalError(null);
      }
    } else if (!localError) {
      setTextValue('');
    }
  }, [value, localError]);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const years = useMemo(() => {
    const list: number[] = [];
    for (let y = maxParts.year; y >= minParts.year; y--) {
      list.push(y);
    }
    return list;
  }, [minParts.year, maxParts.year]);

  function isDateDisabled(iso: string): boolean {
    if (minDate && iso < minDate) return true;
    if (maxDate && iso > maxDate) return true;
    return false;
  }

  function emitValidation(err: string | null) {
    setLocalError(err);
    onValidationChange?.(err);
  }

  function handleTextChange(raw: string) {
    setTextValue(raw);
    const trimmed = raw.trim();
    if (!trimmed) {
      emitValidation(null);
      onChange('');
      return;
    }

    const parsed = parseDateInputToIso(trimmed);
    if (parsed.iso) {
      emitValidation(null);
      onChange(parsed.iso);
      const parts = parseIsoParts(parsed.iso);
      if (parts) {
        const clampedYear = Math.min(Math.max(parts.year, minParts.year), maxParts.year);
        setViewYear(clampedYear);
        setViewMonth(parts.month);
      }
      return;
    }

    if (parsed.complete && parsed.error) {
      emitValidation(parsed.error);
      onChange('');
    } else {
      // Partial input while user is still typing; clear committed ISO until valid
      onChange('');
      if (localError) emitValidation(null);
    }
  }

  function handleTextBlur() {
    const trimmed = textValue.trim();
    if (!trimmed) {
      emitValidation(null);
      return;
    }
    const parsed = parseDateInputToIso(trimmed);
    if (parsed.iso) {
      setTextValue(isoToDisplayDdMmYyyy(parsed.iso));
      emitValidation(null);
      onChange(parsed.iso);
    } else {
      emitValidation(
        parsed.error ?? 'Định dạng ngày không hợp lệ. Vui lòng nhập theo DD/MM/YYYY (ví dụ: 15/06/1994).'
      );
      onChange('');
    }
  }

  function handleOpenToggle() {
    if (disabled) return;
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const selected = parseIsoParts(value);
        if (selected) {
          setViewYear(Math.min(Math.max(selected.year, minParts.year), maxParts.year));
          setViewMonth(selected.month);
        } else {
          setViewYear(maxParts.year);
          setViewMonth(maxParts.month);
        }
      }
      return next;
    });
  }

  function handleSelectDay(day: number) {
    const iso = formatIsoDate(viewYear, viewMonth, day);
    if (isDateDisabled(iso)) return;
    setTextValue(isoToDisplayDdMmYyyy(iso));
    emitValidation(null);
    onChange(iso);
    setOpen(false);
    toggleBtnRef.current?.focus();
  }

  function shiftMonth(delta: number) {
    let nextMonth = viewMonth + delta;
    let nextYear = viewYear;
    if (nextMonth < 1) {
      nextMonth = 12;
      nextYear -= 1;
    } else if (nextMonth > 12) {
      nextMonth = 1;
      nextYear += 1;
    }
    if (nextYear < minParts.year || nextYear > maxParts.year) return;
    setViewYear(nextYear);
    setViewMonth(nextMonth);
  }

  function handleDayKeyDown(event: KeyboardEvent<HTMLButtonElement>, day: number, daysInMonth: number) {
    let targetDay: number | null = null;
    if (event.key === 'ArrowRight') targetDay = day + 1;
    else if (event.key === 'ArrowLeft') targetDay = day - 1;
    else if (event.key === 'ArrowDown') targetDay = day + 7;
    else if (event.key === 'ArrowUp') targetDay = day - 7;
    else if (event.key === 'Home') targetDay = 1;
    else if (event.key === 'End') targetDay = daysInMonth;

    if (targetDay === null) return;
    event.preventDefault();

    const clamped = Math.min(Math.max(targetDay, 1), daysInMonth);
    const btn = dayButtonRefs.current.get(clamped);
    if (btn && !btn.disabled) {
      btn.focus();
    }
  }

  const daysInViewMonth = getDaysInMonth(viewYear, viewMonth);
  // Monday-first weekday offset (0 = Mon ... 6 = Sun)
  const firstDayOfWeekJs = new Date(viewYear, viewMonth - 1, 1).getDay();
  const leadingBlanks = (firstDayOfWeekJs + 6) % 7;

  const effectiveHasError = hasError || Boolean(localError);
  const localErrorId = `${id}-local-error`;
  const describedBy = [ariaDescribedBy, localError ? localErrorId : undefined]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <input
          id={id}
          name={name}
          type="text"
          inputMode="numeric"
          autoComplete="bday"
          disabled={disabled}
          value={textValue}
          onChange={(e) => handleTextChange(e.target.value)}
          onBlur={handleTextBlur}
          placeholder={placeholder}
          aria-invalid={effectiveHasError || undefined}
          aria-describedby={describedBy}
          className={`w-full rounded-[10px] border bg-[#070707] px-3.5 py-2.5 pr-11 text-[14px] text-white placeholder:text-[#737373] cv-tabular cv-transition hover:border-[#4A4A4A] disabled:opacity-50 ${
            effectiveHasError ? 'border-[rgba(248,113,113,0.65)]' : 'border-[#363636]'
          }`}
        />
        <button
          ref={toggleBtnRef}
          type="button"
          disabled={disabled}
          aria-label="Mở lịch chọn ngày"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={handleOpenToggle}
          className="absolute inset-y-0 right-1.5 my-auto h-8 w-8 rounded-[8px] inline-flex items-center justify-center text-[#A3A3A3] hover:bg-white/10 hover:text-white disabled:opacity-40 cursor-pointer cv-transition"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </button>
      </div>

      {localError && (
        <p id={localErrorId} role="alert" className="mt-1 text-[12px] text-[#FCA5A5]">
          {localError}
        </p>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Lịch chọn ngày sinh"
          className="absolute right-0 sm:left-0 sm:right-auto z-40 mt-2 w-[304px] max-w-[calc(100vw-2rem)] rounded-[16px] border border-[#383838] bg-[#121212] p-3.5 text-white shadow-[var(--shadow-cv-window)]"
        >
          {/* Month / Year Controls */}
          <div className="flex items-center justify-between gap-1.5 pb-3 border-b border-[#262626]">
            <button
              type="button"
              aria-label="Tháng trước"
              onClick={() => shiftMonth(-1)}
              className="h-9 w-9 shrink-0 rounded-[8px] border border-[#2F2F2F] bg-[#0B0B0B] text-white hover:bg-[#1E1E1E] inline-flex items-center justify-center cursor-pointer cv-transition"
            >
              ‹
            </button>

            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              <select
                aria-label="Chọn tháng"
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                className="flex-1 min-w-0 rounded-[8px] border border-[#363636] bg-[#070707] px-2 py-1.5 text-[12.5px] text-white"
              >
                {MONTH_LABELS_VI.map((label, idx) => (
                  <option key={label} value={idx + 1}>
                    {label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Chọn năm"
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                className="w-[82px] shrink-0 rounded-[8px] border border-[#363636] bg-[#070707] px-2 py-1.5 text-[12.5px] text-white cv-tabular"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              aria-label="Tháng sau"
              onClick={() => shiftMonth(1)}
              className="h-9 w-9 shrink-0 rounded-[8px] border border-[#2F2F2F] bg-[#0B0B0B] text-white hover:bg-[#1E1E1E] inline-flex items-center justify-center cursor-pointer cv-transition"
            >
              ›
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 pt-2.5 pb-1.5 text-center text-[11px] font-medium text-[#8E8E8E]">
            {WEEKDAY_LABELS_VI.map((w) => (
              <div key={w}>{w}</div>
            ))}
          </div>

          {/* Calendar Day Grid */}
          <div className="grid grid-cols-7 gap-1" role="grid" aria-label="Ngày trong tháng">
            {Array.from({ length: leadingBlanks }).map((_, i) => (
              <div key={`blank-${i}`} aria-hidden="true" />
            ))}
            {Array.from({ length: daysInViewMonth }).map((_, idx) => {
              const day = idx + 1;
              const iso = formatIsoDate(viewYear, viewMonth, day);
              const isSelected = value === iso;
              const isDisabledDay = isDateDisabled(iso);
              return (
                <button
                  key={iso}
                  ref={(el) => {
                    if (el) dayButtonRefs.current.set(day, el);
                    else dayButtonRefs.current.delete(day);
                  }}
                  type="button"
                  disabled={isDisabledDay}
                  aria-label={`Ngày ${day} tháng ${viewMonth} năm ${viewYear}`}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectDay(day)}
                  onKeyDown={(e) => handleDayKeyDown(e, day, daysInViewMonth)}
                  className={`h-9 w-full rounded-[8px] text-[13px] cv-tabular inline-flex items-center justify-center cv-transition ${
                    isSelected
                      ? 'bg-white text-[#050505] font-semibold'
                      : isDisabledDay
                        ? 'text-[#555555] opacity-35 cursor-not-allowed'
                        : 'text-[#E5E5E5] hover:bg-white/15 hover:text-white cursor-pointer'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 pt-2 border-t border-[#242424] flex items-center justify-between gap-2 text-[11px] text-[#9E9E9E]">
            <span>Nhập DD/MM/YYYY hoặc chọn lịch</span>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                toggleBtnRef.current?.focus();
              }}
              className="text-white hover:text-[var(--color-cv-gold)] cursor-pointer font-medium"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
