import { useId, useState } from "react";
import type { Faq } from "../data/faq";
import { MinusIcon, PlusIcon } from "./icons";

/** One answer open at a time. Answers stay in the HTML for search engines and for find in page. */
export function Accordion({ items, first = 0, level = 3 }: { items: Faq[]; first?: number; level?: 3 | 4 }) {
  const id = useId();
  const [open, setOpen] = useState(first);
  const Heading = `h${level}` as "h3" | "h4";
  return (
    <div className="border-b border-frost">
      {items.map((f, i) => {
        const on = i === open;
        const Icon = on ? MinusIcon : PlusIcon;
        return (
          <div key={f.q} className="border-t border-frost pt-5 pb-5 lg:pt-6.75 lg:pb-7">
            <Heading>
              <button type="button" aria-expanded={on} aria-controls={`${id}-${i}`} onClick={() => setOpen(on ? -1 : i)} className="group flex w-full items-center justify-between gap-6 text-left">
                <span className="t-question">{f.q}</span>
                <span className={`grid size-10 shrink-0 place-items-center rounded-chip transition-colors duration-300 ${on ? "bg-shu text-white" : "bg-ice group-hover:bg-frost"}`}>
                  <Icon size={20} />
                </span>
              </button>
            </Heading>
            <div id={`${id}-${i}`} inert={!on} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="max-w-180 pt-4 text-slate">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
