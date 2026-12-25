import { useState } from "react";
import { Accordion } from "../components/Accordion";
import { CloseIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { SampleNote, Tategaki, TextLink } from "../components/ui";
import { faqGroups } from "../data/faq";

export function FaqPage() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const groups = faqGroups
    .map((g) => ({ ...g, items: g.items.filter((f) => words.every((w) => `${f.q} ${f.a}`.toLowerCase().includes(w))) }))
    .filter((g) => g.items.length);
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <PageHead eyebrow="FAQ" kanji="問" title="Hakuba ski trip questions" intro="Short answers from the front desk. If yours is missing, ask us. We answer within one day.">
        <label className="flex h-13 w-full items-center gap-3 rounded-chip border border-ink/32 bg-white px-4 focus-within:border-ink">
          <span className="sr-only">Search the questions</span>
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, for example tattoo" className="h-11 w-full min-w-0 bg-transparent outline-none placeholder:text-slate" />
          {query && (
            <button type="button" aria-label="Clear the search" onClick={() => setQuery("")} className="-mr-2 grid size-9 shrink-0 place-items-center">
              <CloseIcon />
            </button>
          )}
        </label>
      </PageHead>
      <section aria-label="Questions and answers" className="section-y bg-white">
        <div className="wrap flex flex-col gap-16 lg:gap-24">
          <p role="status" className="t-small -mb-8 text-slate">
            {count === 1 ? "1 answer" : `${count} answers`}
          </p>
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-t`} className="grid gap-6 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
              <div className="flex items-start justify-between gap-6 lg:justify-start">
                <Tategaki className="order-2 text-[2.5rem] text-shu lg:order-none">{g.kanji}</Tategaki>
                <h2 id={`${g.id}-t`} className="t-h3">{g.title}</h2>
              </div>
              <Accordion key={query} items={g.items} first={words.length ? 0 : -1} />
            </section>
          ))}
          {!count && (
            <div className="flex flex-col items-start gap-4">
              <p className="t-h3">Nothing found for “{query}”</p>
              <TextLink to="/contact">Ask our concierge instead</TextLink>
            </div>
          )}
          <SampleNote>House rules and prices are samples for a concept. Notes on trains, licences and taxes were checked in December 2026.</SampleNote>
        </div>
      </section>
    </>
  );
}
