import { MinusIcon, PlusIcon } from "./icons";

type Props = { label: string; hint?: string; value: number; min: number; max: number; onChange: (n: number) => void; dark?: boolean };

export function Stepper({ label, hint, value, min, max, onChange, dark = false }: Props) {
  const btn = `grid size-11 place-items-center rounded-chip border transition-colors duration-200 disabled:opacity-35 ${dark ? "border-white/32 enabled:hover:bg-white enabled:hover:text-ink" : "border-ink/32 enabled:hover:bg-ink enabled:hover:text-white"}`;
  return (
    <div role="group" aria-label={label} className="flex items-center justify-between gap-4">
      <p className="flex flex-col">
        <span className="font-semibold">{label}</span>
        {hint && <span className={`t-small ${dark ? "text-mist" : "text-slate"}`}>{hint}</span>}
      </p>
      <div className="flex items-center gap-2">
        <button type="button" aria-label={`Fewer: ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)} className={btn}>
          <MinusIcon />
        </button>
        <output aria-live="polite" className="t-unit w-9 text-center tabular-nums">
          {value}
        </output>
        <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className={btn}>
          <PlusIcon />
        </button>
      </div>
    </div>
  );
}
