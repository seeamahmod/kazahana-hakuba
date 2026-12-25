import { useState } from "react";
import { PageHead, SectionHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, SampleNote, TextLink } from "../components/ui";
import { diets, kaiseki, tables } from "../data/dining";

const seasons = [
  { id: "winter", label: "Winter menu" },
  { id: "summer", label: "Summer menu" },
] as const;

export function Dining() {
  const [season, setSeason] = useState<"winter" | "summer">("winter");
  return (
    <>
      <PageHead eyebrow="Dining" kanji="食" title="Seven courses from one valley" intro="Wasabi that grows in cold spring water, beef from Shinshu, apples from down the road. The kitchen buys what the valley has, and writes the menu afterwards.">
        <Button to="/contact?topic=table" tone="shu">Ask for a table</Button>
      </PageHead>

      <section aria-label="Pictures from the kitchen" className="wrap grid gap-4 md:grid-cols-12 md:gap-6">
        <div data-settle className="relative h-72 overflow-hidden rounded-tile bg-mist md:col-span-8 md:h-130">
          <Photo priority name="plating" alt="Chef placing a flower on a plate of sashimi with long chopsticks" sizes="(width >= 1366px) 975px, 112vw" />
        </div>
        <div className="relative h-72 overflow-hidden rounded-tile bg-mist md:col-span-4 md:h-130">
          <Photo name="soba-table" alt="Buckwheat noodles, tofu, nori and ginger laid out on pale stone" sizes="(width >= 1366px) 424px, (width >= 768px) 34vw, 100vw" />
        </div>
      </section>

      <section aria-labelledby="kaiseki" className="section-y">
        <div className="wrap">
          <SectionHead id="kaiseki" eyebrow="Kaiseki" title="The menu tonight">
            <div role="group" aria-label="Season" className="flex rounded-chip border border-ink/20 bg-white p-1">
              {seasons.map((s) => (
                <button key={s.id} type="button" aria-pressed={season === s.id} onClick={() => setSeason(s.id)} className={`h-11 grow rounded-chip px-5 font-semibold whitespace-nowrap transition-colors duration-300 ${season === s.id ? "bg-ink text-white" : "hover:text-shu"}`}>
                  {s.label}
                </button>
              ))}
            </div>
          </SectionHead>
          <ol aria-live="polite">
            {kaiseki.map((c, i) => (
              <li key={c.kanji} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-x-6 gap-y-1 border-t border-ink/20 py-5 md:grid-cols-[3rem_9rem_minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-x-12 lg:py-6">
                <span aria-hidden="true" className="t-index text-slate max-md:hidden">{i + 1}</span>
                <span className="flex flex-col gap-1.5 max-md:row-span-2">
                  <span lang="ja" className="font-mincho text-[2rem] leading-none text-shu lg:text-[2.5rem]">{c.kanji}</span>
                  <span className="t-small text-slate">{c.reading}</span>
                </span>
                <h3 className="text-slate">{c.course}</h3>
                <p className="t-title max-md:text-xl">{c[season]}</p>
              </li>
            ))}
          </ol>
          <p className="border-t border-ink/20 pt-6 text-slate">¥14,000 a person, tax included. Children up to 12 eat a shorter menu for ¥6,500. The names and the order of courses differ from house to house. This is ours.</p>
        </div>
      </section>

      <section aria-labelledby="tables" className="section-y on-dark bg-ink text-white">
        <div className="wrap">
          <SectionHead light id="tables" eyebrow="Where and when" title="Four tables, one kitchen" />
          <div data-stagger className="grid gap-4 md:grid-cols-2 lg:gap-6">
            {tables.map((t) => (
              <article key={t.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-8 gap-y-5 rounded-tile bg-panel p-6 sm:p-10">
                <h3 className="t-h3">{t.name}</h3>
                <span lang="ja" aria-hidden="true" className="font-mincho text-[2.75rem] leading-none text-[#dd5f48]">{t.kanji}</span>
                <p className="col-span-2 max-w-120 text-mist">{t.text}</p>
                <div className="col-span-2 flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-ridge pt-5 font-medium">
                  <p>{t.hours}</p>
                  <p>{t.price}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="diets" className="section-y bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>Diets</Eyebrow>
            <h2 id="diets" className="t-h2">What we can and cannot cook</h2>
            <p className="text-slate">Dashi, the stock under almost everything in Japan, is often made with fish. So please tell us early, not at the table.</p>
            <TextLink to="/journal/how-to-eat-soba">Ten minutes at the soba counter</TextLink>
          </div>
          <div className="flex flex-col gap-8">
            <dl className="border-b border-frost">
              {diets.map(([k, v]) => (
                <div key={k} className="grid gap-x-8 gap-y-1 border-t border-frost py-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
                  <dt className="t-card">{k}</dt>
                  <dd className="text-slate">{v}</dd>
                </div>
              ))}
            </dl>
            <SampleNote>Sample menus, hours and prices for a concept. There is no real table to book.</SampleNote>
          </div>
        </div>
      </section>
    </>
  );
}
