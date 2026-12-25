import { useState } from "react";
import { BusIcon, CarIcon, InfoIcon, PinIcon, TrainIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Eyebrow, SampleNote, Tategaki, TextLink } from "../components/ui";
import { drivingRules, routes, travelSources, type Step } from "../data/travel";

const icons: Record<Step["mode"], typeof TrainIcon> = { train: TrainIcon, bus: BusIcon, car: CarIcon, walk: PinIcon };

export function Getting() {
  const [at, setAt] = useState(0);
  const r = routes[at];
  return (
    <>
      <PageHead eyebrow="Getting to Hakuba" kanji="道" title="Tokyo to Hakuba, step by step" intro="A fast train, a change of platform and one winding road. Choose where you start and read it like a timetable. All times are for a normal winter day." />

      <section aria-label="Routes" className="wrap">
        <div role="group" aria-label="Where do you start?" className="grid grid-cols-2 gap-px overflow-hidden rounded-t-tile border border-b-0 border-frost bg-frost lg:grid-cols-4">
          {routes.map((x, i) => (
            <button key={x.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`flex items-center justify-between gap-3 p-4 text-left transition-colors duration-300 sm:p-6 ${i === at ? "bg-ink text-white" : "bg-white hover:bg-ice"}`}>
              <span className="leading-tight font-semibold sm:text-lg">{x.from}</span>
              <span lang="ja" aria-hidden="true" className={`font-mincho text-lg max-sm:hidden ${i === at ? "text-[#dd5f48]" : "text-shu"}`}>{x.kanji}</span>
            </button>
          ))}
        </div>
        <div aria-live="polite" className="grid rounded-b-tile bg-white lg:grid-cols-[24rem_minmax(0,1fr)]">
          <div className="flex flex-col gap-4 border-b border-frost p-6 sm:p-10 lg:border-r lg:border-b-0">
            <p className="t-tiny text-slate">In total</p>
            <p className="t-h2">{r.total}</p>
            <p className="t-intro text-slate">{r.summary}</p>
          </div>
          <div className="flex flex-col gap-8 p-6 sm:p-10">
            <ol className="flex flex-col">
              {r.steps.map((s, i) => {
                const Icon = icons[s.mode];
                return (
                  <li key={s.title} className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 pb-8 last:pb-0 sm:grid-cols-[2.75rem_10rem_minmax(0,1fr)] sm:gap-x-8">
                    {i < r.steps.length - 1 && <span aria-hidden="true" className="absolute top-11 bottom-0 left-[1.3125rem] w-0.5 bg-shu" />}
                    <span className="grid size-11 place-items-center rounded-chip bg-shu text-white max-sm:row-span-2"><Icon size={20} /></span>
                    <span className="t-unit pt-1.5 max-sm:pb-2">{s.time}</span>
                    <span className="flex flex-col gap-1 sm:pt-1.5">
                      <span className="t-card">{s.title}</span>
                      <span className="text-slate">{s.text}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="flex items-start gap-3 rounded-chip bg-ice p-5">
              <InfoIcon size={20} className="mt-0.5 shrink-0 text-shu" />
              {r.tip}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="shuttle" className="section-y">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_30.5rem] lg:gap-24">
          <div className="flex flex-col items-start gap-8">
            <Eyebrow>Our shuttle</Eyebrow>
            <h2 id="shuttle" className="t-h2 max-w-160">Free from Nagano and Hakuba stations</h2>
            <dl className="w-full border-b border-ink/20">
              {[
                ["From Nagano, East Exit", "11:30, 14:00, 16:30, 19:00"],
                ["From Kazahana", "08:30, 11:00, 13:30, 16:00"],
                ["From Hakuba Station", "On request, about 10 minutes"],
                ["Luggage", "Two bags and one ski bag each"],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-x-8 gap-y-1 border-t border-ink/20 py-4 sm:grid-cols-[15rem_minmax(0,1fr)]">
                  <dt className="text-slate">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="max-w-150 text-slate">You can also send your bags ahead. Luggage delivery works very well in Japan, from airports, hotels and many convenience stores. Allow at least two days, more in heavy snow.</p>
            <SampleNote>The shuttle and its times are samples. Trains, public buses and rules were checked in December 2026. Look them up again before you travel.</SampleNote>
          </div>
          <div data-drift="0.85" className="relative h-110 overflow-hidden rounded-tile bg-mist lg:h-155">
            <Photo name="winter-road" alt="Road winding through a snowy mountain valley" sizes="(width >= 1024px) 540px, 110vw" />
          </div>
        </div>
      </section>

      <section id="driving" aria-labelledby="driving-title" className="section-y on-dark bg-ink text-white">
        <div className="wrap grid gap-12 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>Driving</Eyebrow>
            <h2 id="driving-title" className="t-h2">Check your licence before your tyres</h2>
            <Tategaki className="text-[2.5rem] text-[#dd5f48] max-lg:hidden">雪道</Tategaki>
          </div>
          <div className="flex flex-col gap-10">
            <dl className="border-b border-ridge">
              {drivingRules.map(([k, v]) => (
                <div key={k} className="grid gap-x-8 gap-y-1 border-t border-ridge py-5 sm:grid-cols-[10rem_minmax(0,1fr)]">
                  <dt className="t-card">{k}</dt>
                  <dd className="text-mist">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-2">
              <p className="t-tiny pb-2 text-mist">Check it yourself</p>
              {travelSources.map((s) => (
                <p key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-inline inline-flex min-h-8 items-center hover:text-mist">{s.label}</a>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Questions" className="bg-white py-14">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <p className="t-title">Late flight, seven suitcases, a cello?</p>
          <TextLink to="/contact?topic=travel">Ask our concierge about your journey</TextLink>
        </div>
      </section>
    </>
  );
}
