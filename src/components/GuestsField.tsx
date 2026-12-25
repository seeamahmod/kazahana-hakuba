import { useCallback, useId, useRef, useState } from "react";
import { useDismiss } from "../lib/hooks";
import { guestsLabel, type Guests } from "../lib/stay";
import { UserIcon } from "./icons";
import { Stepper } from "./Stepper";

type Props = { value: Guests; onChange: (g: Guests) => void; labelClass?: string; boxClass?: string };

export function GuestsField({ value, onChange, labelClass = "", boxClass = "" }: Props) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, box, opener, close);

  return (
    <div ref={box} className="relative flex min-w-0 flex-col gap-2">
      <span id={`${id}-l`} className={`t-tiny ${labelClass}`}>
        Guests
      </span>
      <button ref={opener} type="button" aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}-l ${id}-v`} onClick={() => setOpen(!open)} className={`flex h-13 w-full items-center gap-2 rounded-chip bg-white px-3 text-left sm:gap-2.5 sm:px-4 text-ink ${boxClass}`}>
        <UserIcon size={20} className="shrink-0 text-slate" />
        <span id={`${id}-v`}>{guestsLabel(value)}</span>
      </button>
      {open && (
        <div role="dialog" aria-label="Choose guests" className="on-light absolute inset-x-0 top-full z-30 mt-2 flex animate-[pop-in_.25s_var(--ease-out-soft)] flex-col gap-4 rounded-tile border border-frost bg-white p-5 text-ink shadow-[0_24px_48px_-16px_rgb(14_26_36/.35)]">
          <Stepper label="Adults" hint="From 13" value={value.adults} min={1} max={6} onChange={(adults) => onChange({ ...value, adults })} />
          <Stepper label="Children" hint="0 to 12" value={value.children} min={0} max={5} onChange={(children) => onChange({ ...value, children })} />
          <button type="button" onClick={() => { close(); opener.current?.focus(); }} className="h-11 rounded-chip bg-ink font-semibold text-white">
            Done
          </button>
        </div>
      )}
    </div>
  );
}
