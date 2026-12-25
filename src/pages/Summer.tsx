import { useState } from "react";
import { PageHead, SectionHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, SampleNote } from "../components/ui";
import { almanac, summerMonths, walks } from "../data/summer";

const words = ["Not now", "Possible", "At its best"];

export function Summer() {
  const [month, setMonth] = useState(1);
  const best = almanac.filter((a) => a.score[month] === 2);
  return (
    <>
      <PageHead eyebrow="Summer on the ridge" kanji="夏" title="Hakuba in summer: the snow is still up there" intro="From 1 June to 31 October the lifts carry boots instead of skis. Nights are cool, the paths are quiet and the onsen is just as hot.">
        <Button to="/packages#green-ridge" tone="shu">Two nights on the ridge</Button>
      </PageHead>

      <section aria-label="Pictures" className="wrap grid gap-4 md:grid-cols-12 md:gap-6">
        <div className="relative h-90 overflow-hidden rounded-tile bg-mist md:col-span-5 md:h-150">
          <Photo priority name="ridges" alt="Layers of blue mountain ridges fading into an orange sky" sizes="(width >= 1366px) 536px, (width >= 768px) 42vw, 100vw" className="object-[50%_70%]" />
        </div>
        <div data-drift="0.85" className="relative h-72 overflow-hidden rounded-tile bg-mist md:col-span-7 md:h-150">
          <Photo name="marsh" alt="Misty highland marsh with tall grass, dark conifers and low hills" sizes="(width >= 1366px) 830px, (width >= 768px) 64vw, 110vw" />
        </div>
      </section>

      <section aria-labelledby="almanac" className="section-y">
        <div className="wrap">
          <SectionHead id="almanac" eyebrow="Almanac" title="What happens when">
            <p>Choose a month. A full square is the best time, a small one means: with a bit of luck.</p>
          </SectionHead>
          <div className="grid grid-cols-[minmax(0,1fr)_repeat(5,2.75rem)] items-center sm:grid-cols-[minmax(0,1fr)_repeat(5,4.5rem)] lg:grid-cols-[minmax(0,1fr)_repeat(5,7rem)]">
            <span aria-hidden="true" />
            {summerMonths.map((m, i) => (
              <button key={m} type="button" aria-pressed={i === month} onClick={() => setMonth(i)} className={`t-index mb-3 h-11 rounded-chip uppercase transition-colors duration-300 ${i === month ? "bg-ink text-white" : "hover:bg-frost"}`}>
                {m}
              </button>
            ))}
            {almanac.map((a) => (
              <div key={a.name} className="contents">
                <p className="flex items-center gap-4 border-t border-ink/20 py-4 pr-2 sm:gap-6">
                  <span lang="ja" aria-hidden="true" className="font-mincho text-[1.75rem] leading-none text-shu max-sm:hidden">{a.kanji}</span>
                  <span className="flex flex-col">
                    <span className="leading-tight font-semibold">{a.name}</span>
                    <span className="t-small text-slate max-md:hidden">{a.note}</span>
                  </span>
                </p>
                {a.score.map((s, i) => (
                  <span key={i} className={`grid h-full min-h-14 place-items-center border-t border-ink/20 transition-colors duration-300 ${i === month ? "bg-white" : ""}`}>
                    <span className="sr-only">{`${summerMonths[i]}: ${words[s]}`}</span>
                    <span aria-hidden="true" className={s === 2 ? "size-6 bg-shu" : s === 1 ? "size-2.5 bg-steel" : "h-px w-3 bg-steel"} />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p role="status" className="border-t border-ink/20 pt-6 text-lg">
            <span className="font-semibold">{["June", "July", "August", "September", "October"][month]}:</span> {best.length ? `at its best are ${best.map((b) => b.name.toLowerCase()).join(", ")}.` : "a bit of everything."}
          </p>
        </div>
      </section>

      <section aria-labelledby="walks" className="section-y bg-white">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
          <div className="flex flex-col gap-6 lg:sticky lg:top-24">
            <Eyebrow>On foot</Eyebrow>
            <h2 id="walks" className="t-h2">Three walks from the door</h2>
            <div className="relative h-72 overflow-hidden rounded-tile bg-mist lg:h-100">
              <Photo name="snow-trail" alt="Mountain path between rocks with old snow on both sides" sizes="(width >= 1024px) 384px, 100vw" />
            </div>
          </div>
          <div className="flex flex-col gap-8">
            {walks.map((w) => (
              <article key={w.name} className="flex flex-col gap-5 border-t border-frost pt-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="t-h3">{w.name}</h3>
                  <p className="t-meta text-slate">{w.level}</p>
                </div>
                <p className="max-w-150 text-slate">{w.text}</p>
                <dl className="grid max-w-150 grid-cols-3 pb-3">
                  {[["Time", w.time], ["Length", w.length], ["Climb", `${w.climb} m`]].map(([k, v]) => (
                    <div key={k} className="flex flex-col-reverse gap-1">
                      <dt className="t-small text-slate">{k}</dt>
                      <dd className="t-unit normal-case">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
            <SampleNote>Invented walks for a concept. On real paths, take rain gear and a map, tell somebody where you go, and turn back when thunder comes. Bears live in the forests of Nagano, so walkers there carry a bell.</SampleNote>
          </div>
        </div>
      </section>
    </>
  );
}
