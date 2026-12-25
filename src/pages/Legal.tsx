import { Eyebrow, Tategaki } from "../components/ui";
import type { LegalPage } from "../data/legal";

export const Legal = ({ page }: { page: LegalPage }) => (
  <article className="bg-white pt-28 pb-18 lg:pt-41 lg:pb-32">
    <div className="wrap grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
      <header className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
        <Eyebrow>Concept website</Eyebrow>
        <h1 className="t-page">{page.title}</h1>
        <p className="t-intro text-slate">{page.intro}</p>
        <Tategaki className="self-start text-[3rem] text-shu max-lg:hidden">{page.kanji}</Tategaki>
      </header>
      <div>
        {page.sections.map((s) => (
          <section key={s.h} className="grid gap-x-12 gap-y-3 border-t border-frost py-7 md:grid-cols-[14rem_minmax(0,1fr)]">
            <h2 className="t-card">{s.h}</h2>
            <div className="flex max-w-150 flex-col gap-3 text-slate">
              {s.p.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>
        ))}
        <p className="t-small border-t border-frost pt-6 text-slate">Last changed on 25 December 2026.</p>
      </div>
    </div>
  </article>
);
