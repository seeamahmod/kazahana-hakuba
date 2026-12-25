import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { addDays, isoFrom, longDate, months, parts, shortDate, weekday } from "../lib/dates";
import { useDismiss } from "../lib/hooks";
import { ArrowLeftIcon, ArrowRightIcon, CalendarIcon } from "./icons";

type Props = {
  label: string;
  value: string;
  onChange: (iso: string) => void;
  /** First day that can be chosen */
  min: string | null;
  /** Other end of the stay, tinted in the calendar */
  other?: string;
  labelClass?: string;
  boxClass?: string;
  align?: "left" | "right";
};

const week = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, PageUp: -28, PageDown: 28 };

/** Date button with a small month calendar. Works with a mouse, a finger and the arrow keys. */
export function DateField({ label, value, onChange, min, other, labelClass = "", boxClass = "", align = "left" }: Props) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(value);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, box, opener, close);

  const allowed = (iso: string) => !min || iso >= min;
  const { year, month } = parts(cursor);
  const first = isoFrom(year, month, 1);
  const count = parts(addDays(isoFrom(year, month + 1, 1), -1)).day;
  const days = Array.from({ length: count }, (_, i) => addDays(first, i));

  useEffect(() => {
    if (open && moveFocus.current) grid.current?.querySelector<HTMLElement>(`[data-day="${cursor}"]`)?.focus();
    moveFocus.current = false;
  }, [open, cursor]);

  const toggle = () => {
    setCursor(allowed(value) ? value : (min ?? value));
    moveFocus.current = true;
    setOpen(!open);
  };
  const onKey = (e: KeyboardEvent) => {
    const by = moves[e.key];
    if (!by) return;
    e.preventDefault();
    const next = addDays(cursor, by);
    moveFocus.current = true;
    setCursor(allowed(next) ? next : (min ?? next));
  };
  const turn = (by: number) => {
    const next = isoFrom(year, month + by, 1);
    setCursor(allowed(next) ? next : (min ?? next));
  };
  const pick = (iso: string) => {
    onChange(iso);
    setOpen(false);
    opener.current?.focus();
  };
  const canGoBack = !min || first > min;

  return (
    <div ref={box} className="relative flex min-w-0 flex-col gap-2">
      <span id={`${id}-l`} className={`t-tiny ${labelClass}`}>
        {label}
      </span>
      <button ref={opener} type="button" aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}-l ${id}-v`} onClick={toggle} className={`flex h-13 w-full items-center gap-2 rounded-chip bg-white px-3 text-left sm:gap-2.5 sm:px-4 whitespace-nowrap text-ink ${boxClass}`}>
        <CalendarIcon size={20} className="shrink-0 text-slate max-[379px]:hidden" />
        <span id={`${id}-v`}>{shortDate(value)}</span>
      </button>
      {open && (
        <div role="dialog" aria-label={`Choose ${label.toLowerCase()} date`} className={`on-light absolute top-full z-30 mt-2 w-76 max-w-[calc(100vw-2.5rem)] animate-[pop-in_.25s_var(--ease-out-soft)] rounded-tile border border-frost bg-white p-4 text-ink shadow-[0_24px_48px_-16px_rgb(14_26_36/.35)] ${align === "right" ? "right-0" : "left-0"}`}>
          <div className="flex items-center justify-between pb-3">
            <button type="button" aria-label="Previous month" disabled={!canGoBack} onClick={() => turn(-1)} className="grid size-11 place-items-center rounded-chip hover:bg-ice disabled:opacity-30">
              <ArrowLeftIcon />
            </button>
            <p aria-live="polite" className="t-index uppercase">
              {months[month]} {year}
            </p>
            <button type="button" aria-label="Next month" onClick={() => turn(1)} className="grid size-11 place-items-center rounded-chip hover:bg-ice">
              <ArrowRightIcon />
            </button>
          </div>
          <div ref={grid} onKeyDown={onKey} className="grid grid-cols-7 text-center text-sm">
            {week.map((d) => (
              <span key={d} aria-hidden="true" className="pb-2 text-slate">
                {d}
              </span>
            ))}
            {days.map((iso, i) => {
              const on = iso === value;
              const between = other && ((iso > value && iso < other) || (iso < value && iso > other));
              return (
                <button
                  key={iso}
                  type="button"
                  data-day={iso}
                  tabIndex={iso === cursor ? 0 : -1}
                  disabled={!allowed(iso)}
                  aria-label={longDate(iso)}
                  aria-pressed={on}
                  onClick={() => pick(iso)}
                  style={i === 0 ? { gridColumnStart: weekday(iso) + 1 } : undefined}
                  className={`grid h-10 place-items-center tabular-nums transition-colors duration-200 disabled:text-steel disabled:line-through ${on ? "rounded-chip bg-shu font-semibold text-white" : iso === other ? "rounded-chip bg-ink text-white" : between ? "bg-ice" : "rounded-chip hover:bg-ice"}`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
