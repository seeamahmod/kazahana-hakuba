import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "./icons";

const tones = {
  ink: "bg-ink text-white hover:bg-ridge",
  shu: "bg-shu text-white hover:bg-shu-deep",
  white: "bg-white text-ink hover:bg-ice",
  line: "border border-ink/32 text-ink hover:border-ink hover:bg-ink hover:text-white",
  lineLight: "border border-white/32 text-white hover:border-white hover:bg-white hover:text-ink",
};
export type Tone = keyof typeof tones;

type Props = { tone?: Tone; arrow?: boolean; className?: string; children: ReactNode };
type AsLink = Props & { to: string; onClick?: () => void };
type AsButton = Props & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined };

export function Button({ tone = "ink", arrow = true, className = "", children, ...rest }: AsLink | AsButton) {
  const cls = `group/btn inline-flex min-h-13 items-center justify-center gap-2.5 rounded-chip px-6 text-center leading-tight font-semibold transition-colors duration-300 ${tones[tone]} ${className}`;
  const body = (
    <>
      {children}
      {arrow && <ArrowUpRightIcon className="shrink-0 transition-transform duration-300 ease-out-soft group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />}
    </>
  );
  if (rest.to !== undefined)
    return (
      <Link to={rest.to} onClick={rest.onClick} className={cls}>
        {body}
      </Link>
    );
  return (
    <button type="button" {...rest} className={cls}>
      {body}
    </button>
  );
}

export const Eyebrow = ({ children, mark = "bg-shu", className = "" }: { children: ReactNode; mark?: string; className?: string }) => (
  <p className={`t-label flex items-center gap-2.5 ${className}`}>
    <span aria-hidden="true" className={`size-2 shrink-0 ${mark}`} />
    {children}
  </p>
);

/** Small honest label for sample data and concept content. */
export const SampleNote = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <p className={`t-small flex max-w-3xl items-start gap-3 border-l-2 border-shu pl-4 ${dark ? "text-mist" : "text-slate"}`}>
    <span>{children}</span>
  </p>
);

export const TextLink = ({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={`group/link inline-flex min-h-11 items-center gap-2 font-semibold ${className}`}>
    <span className="link-line pb-0.5">{children}</span>
    <ArrowUpRightIcon className="text-shu transition-transform duration-300 ease-out-soft group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
  </Link>
);

/** Two character label set from top to bottom, the vertical accent of the inner pages. */
export const Tategaki = ({ children, className = "" }: { children: string; className?: string }) => (
  <span lang="ja" aria-hidden="true" className={`tategaki ${className}`}>
    {children}
  </span>
);
