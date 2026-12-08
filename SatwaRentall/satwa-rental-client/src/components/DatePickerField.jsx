import React, { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import {
  formatDisplayDate,
  formatMonthYear,
  getToday,
  parseIsoDate,
  toIsoDate,
} from "../utils/dateUtils";

const WEEKDAY_LABELS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

/**
 * Menentukan bulan awal yang ditampilkan saat popover kalender dibuka.
 */
function resolveInitialMonth(value, min, today) {
  const anchor = value || (min && min > today ? min : today);
  const parsed = parseIsoDate(anchor) || parseIsoDate(today) || new Date();
  return { year: parsed.getFullYear(), month: parsed.getMonth() };
}

/**
 * Pemilih tanggal kustom bertema gelap dengan kontras tinggi dan placeholder ramah pengguna.
 */
export default function DatePickerField({
  id,
  label,
  value,
  onChange,
  min,
  placeholder = "Silahkan Pilih Tanggal",
}) {
  const todayIso = getToday();
  const containerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState(() => resolveInitialMonth(value, min, todayIso));

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(view.year, view.month, 1).getDay();
    const totalDays = new Date(view.year, view.month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push({ type: "empty", key: `empty-${i}` });
    }

    for (let day = 1; day <= totalDays; day += 1) {
      const iso = toIsoDate(view.year, view.month, day);
      cells.push({
        type: "day",
        key: iso,
        day,
        iso,
        disabled: Boolean(min && iso < min),
        selected: value === iso,
        isToday: todayIso === iso,
      });
    }

    return cells;
  }, [view.year, view.month, min, value, todayIso]);

  const canGoPrevMonth = useMemo(() => {
    if (!min) return true;
    const prevMonthLastDay = new Date(view.year, view.month, 0);
    const prevLastIso = toIsoDate(
      prevMonthLastDay.getFullYear(),
      prevMonthLastDay.getMonth(),
      prevMonthLastDay.getDate()
    );
    return prevLastIso >= min;
  }, [min, view.year, view.month]);

  function toggleCalendar() {
    if (!isOpen) {
      setView(resolveInitialMonth(value, min, todayIso));
    }
    setIsOpen((prev) => !prev);
  }

  function shiftMonth(delta) {
    setView((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  }

  function selectDate(iso) {
    onChange(iso);
    setIsOpen(false);
  }

  const displayText = value ? formatDisplayDate(value) : "";
  const canSelectToday = !min || todayIso >= min;

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={toggleCalendar}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={label ? `${label}: ${displayText || placeholder}` : placeholder}
        className={`group flex w-full items-center justify-between gap-3 rounded-xl border bg-stone-950 px-3.5 py-2.5 text-left transition outline-none ${
          isOpen
            ? "border-amber-400 ring-2 ring-amber-500/30"
            : "border-stone-700 hover:border-stone-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-500/25"
        }`}
      >
        <span className={displayText ? "font-medium text-stone-100" : "text-stone-400"}>
          {displayText || placeholder}
        </span>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/50 bg-amber-500/15 text-amber-300 transition group-hover:border-amber-300 group-hover:bg-amber-500/25 group-hover:text-amber-200">
          <Calendar size={17} strokeWidth={2.25} aria-hidden="true" />
        </span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label={`Kalender ${label || "tanggal"}`}
          className="absolute left-0 top-full z-50 mt-2 w-full min-w-[280px] max-w-[360px] rounded-2xl border border-stone-600 bg-stone-900 p-4 shadow-2xl shadow-black/90 ring-1 ring-white/15"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              disabled={!canGoPrevMonth}
              aria-label="Bulan sebelumnya"
              className="rounded-lg border border-stone-600 bg-stone-800 p-2 text-stone-100 transition hover:border-amber-400 hover:bg-stone-700 hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-stone-600 disabled:hover:bg-stone-800 disabled:hover:text-stone-100"
            >
              <ChevronLeft size={16} strokeWidth={2.5} />
            </button>

            <p className="text-sm font-bold capitalize tracking-wide text-white">
              {formatMonthYear(view.year, view.month)}
            </p>

            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Bulan berikutnya"
              className="rounded-lg border border-stone-600 bg-stone-800 p-2 text-stone-100 transition hover:border-amber-400 hover:bg-stone-700 hover:text-amber-300"
            >
              <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          </div>

          <div className="mb-1.5 grid grid-cols-7 gap-1 text-center">
            {WEEKDAY_LABELS.map((dayName) => (
              <span
                key={dayName}
                className="py-1 text-xs font-bold uppercase tracking-wider text-amber-400"
              >
                {dayName}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {calendarCells.map((cell) => {
              if (cell.type === "empty") {
                return <div key={cell.key} aria-hidden="true" className="h-9" />;
              }

              let stateClasses =
                "bg-stone-800/90 font-semibold text-stone-100 hover:bg-amber-500/25 hover:text-amber-200 hover:ring-1 hover:ring-amber-400";
              if (cell.selected) {
                stateClasses =
                  "bg-amber-500 font-extrabold text-stone-950 shadow-md shadow-amber-500/30 hover:bg-amber-400";
              } else if (cell.disabled) {
                stateClasses =
                  "cursor-not-allowed bg-stone-950/60 text-stone-600 opacity-50";
              } else if (cell.isToday) {
                stateClasses =
                  "bg-stone-800 font-bold text-amber-300 ring-2 ring-amber-400 hover:bg-amber-500/25";
              }

              return (
                <button
                  key={cell.key}
                  type="button"
                  disabled={cell.disabled}
                  onClick={() => selectDate(cell.iso)}
                  aria-label={formatDisplayDate(cell.iso)}
                  aria-pressed={cell.selected}
                  className={`flex h-9 w-full items-center justify-center rounded-lg text-sm transition ${stateClasses}`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-stone-700 pt-3">
            <button
              type="button"
              disabled={!canSelectToday}
              onClick={() => selectDate(todayIso)}
              className="rounded-lg px-2 py-1 text-xs font-bold text-amber-300 transition hover:bg-amber-500/15 hover:text-amber-200 disabled:cursor-not-allowed disabled:text-stone-600 disabled:hover:bg-transparent"
            >
              Hari Ini
            </button>

            <div className="flex items-center gap-2">
              {value && (
                <button
                  type="button"
                  onClick={() => selectDate("")}
                  className="rounded-lg px-2.5 py-1 text-xs font-semibold text-stone-300 transition hover:bg-stone-800 hover:text-white"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-stone-600 bg-stone-800 px-3 py-1 text-xs font-semibold text-stone-100 transition hover:border-stone-400 hover:bg-stone-700"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
