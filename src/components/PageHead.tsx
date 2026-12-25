import type { ReactNode } from "react";
import { Eyebrow, Tategaki } from "./ui";

type Props = { eyebrow: string; title: string; intro: string; kanji: string; children?: ReactNode; tone?: "ice" | "white" };

/** Opening of the inner pages: one condensed line, a short intro and the page's word written from top to bottom. */
export const PageHead = ({ eyebrow, title, intro, kanji, children, tone = "ice" }: Props) => (
  <header className={`pt-28 pb-12 lg:pt-41 lg:pb-16 ${tone === "white" ? "bg-white" : ""}`}>
    <div className="wrap relative flex gap-12">
      <div className="flex min-w-0 grow flex-col gap-8 lg:gap-10">
        <Eyebrow>{eyebrow}</Eyebrow>
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_24.5rem] lg:gap-16">
          <h1 className="t-page max-w-190">{title}</h1>
          <div className="flex max-w-150 flex-col items-start gap-7">
            <p className="t-intro text-slate">{intro}</p>
            {children}
          </div>
        </div>
      </div>
      <Tategaki className="shrink-0 text-[2.25rem] text-shu max-lg:absolute max-lg:-top-2.5 max-lg:right-5 md:max-lg:right-8 lg:border-l lg:border-frost lg:pl-8 lg:text-[3.5rem]">{kanji}</Tategaki>
    </div>
  </header>
);

type HeadProps = { eyebrow?: string; title: string; children?: ReactNode; light?: boolean; id?: string };

export const SectionHead = ({ eyebrow, title, children, light = false, id }: HeadProps) => (
  <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end lg:gap-16 lg:pb-16">
    <div className="flex flex-col gap-6">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="t-h2 max-w-175 text-balance">{title}</h2>
    </div>
    {children && <div className={`max-w-98 ${light ? "text-mist" : "text-slate"}`}>{children}</div>}
  </div>
);
