import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { CheckIcon, ChevronDownIcon } from "./icons";
import { Button } from "./ui";

const box = "w-full rounded-chip border bg-white px-4 text-ink transition-colors duration-300 placeholder:text-slate/70 hover:border-slate focus:border-ink";
const edge = (error?: string) => (error ? "border-shu" : "border-frost");

type A11y = { id: string; "aria-invalid": boolean; "aria-describedby": string };
type FieldProps = { label: string; hint?: string; error?: string; children: (a11y: A11y) => ReactNode };

/** Label, control, then hint or error, wired together for screen readers. */
function Field({ label, hint, error, children }: FieldProps) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="t-tiny leading-[1.3] text-slate">
        {label}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-note` })}
      <p id={`${id}-note`} className={`t-small empty:hidden ${error ? "font-medium text-shu-deep" : "text-slate"}`}>
        {error || hint}
      </p>
    </div>
  );
}

type Common = { label: string; hint?: string; error?: string; value: string; onChange: (value: string) => void };

export const TextField = ({ label, hint, error, value, onChange, ...rest }: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) => (
  <Field label={label} hint={hint} error={error}>
    {(a11y) => <input {...rest} {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 ${box} ${edge(error)}`} />}
  </Field>
);

export const TextArea = ({ label, hint, error, value, onChange, placeholder }: Common & { placeholder?: string }) => (
  <Field label={label} hint={hint} error={error}>
    {(a11y) => <textarea {...a11y} rows={5} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={`py-3.5 ${box} ${edge(error)}`} />}
  </Field>
);

export type Option = { value: string; label: string };

export const SelectField = ({ label, hint, error, value, onChange, options }: Common & { options: Option[] }) => (
  <Field label={label} hint={hint} error={error}>
    {(a11y) => (
      <span className="relative block">
        <select {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 appearance-none truncate pr-11 ${box} ${edge(error)}`}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-shu" />
      </span>
    )}
  </Field>
);

type ChoiceProps = { legend: string; name: string; value: string; onChange: (v: string) => void; options: Option[]; dark?: boolean };

/** Radio group drawn as a row of tiles. */
export const Choices = ({ legend, name, value, onChange, options, dark = false }: ChoiceProps) => (
  <fieldset className="min-w-0">
    <legend className={`t-tiny pb-3 leading-[1.3] ${dark ? "text-mist" : "text-slate"}`}>{legend}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label
          key={o.value}
          className={`relative flex min-h-11 cursor-pointer items-center rounded-chip border px-4 py-2 leading-tight font-medium transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-shu ${dark ? "border-white/32 hover:border-white has-checked:border-shu has-checked:bg-shu" : "border-frost bg-white hover:border-slate has-checked:border-ink has-checked:bg-ink has-checked:text-white"}`}
        >
          <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="absolute inset-0 cursor-pointer opacity-0" />
          {o.label}
        </label>
      ))}
    </div>
  </fieldset>
);

/** On-page answer after a form. Every form on this site is a demo, and this says so. */
export const DemoResult = ({ title, children, onReset, resetLabel = "Start again" }: { title: string; children: ReactNode; onReset: () => void; resetLabel?: string }) => (
  <div role="status" className="flex flex-col items-start gap-5 rounded-tile border border-frost bg-white p-6 sm:p-10">
    <span className="grid size-10 place-items-center rounded-chip bg-shu text-white">
      <CheckIcon />
    </span>
    <p className="t-h3">{title}</p>
    <div className="flex flex-col gap-3 text-slate">{children}</div>
    <p className="border-l-2 border-shu pl-4 font-medium">Demo form: nothing was sent and nothing was stored.</p>
    <Button tone="line" arrow={false} onClick={onReset}>
      {resetLabel}
    </Button>
  </div>
);
