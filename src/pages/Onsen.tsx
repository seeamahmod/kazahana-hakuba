import { ClockIcon, TemperatureIcon } from "../components/icons";
import { SectionHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, SampleNote, Tategaki, TextLink } from "../components/ui";
import { baths, careful, steps } from "../data/onsen";

export const Onsen = () => (
  <>
    <header data-settle className="on-dark relative flex min-h-[min(100svh,60rem)] flex-col justify-end overflow-hidden bg-ink pt-36 pb-10 text-white lg:pb-16">
      <Photo priority name="onsen-dusk" alt="Steaming outdoor onsen between snowy rocks and lanterns at dusk" sizes="112vw" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-ink/80 via-ink/10 via-40% to-ink/85" />
      <div className="wrap relative flex items-end justify-between gap-8">
        <div className="flex flex-col gap-6">
          <Eyebrow>Onsen</Eyebrow>
          <h1 className="t-page max-w-210">Cedar onsen under falling snow</h1>
          <p className="t-intro max-w-140">The spring comes up at 42°C from below the ridge. No pump, no pool lights. Just hot water, cold air and the sound of snow sliding off a branch.</p>
        </div>
        <Tategaki className="text-[3rem] max-md:hidden lg:text-[5rem]">湯気</Tategaki>
      </div>
    </header>

    <section aria-labelledby="baths" className="section-y">
      <div className="wrap">
        <SectionHead id="baths" eyebrow="Three baths" title="Outside, inside, alone">
          <p>All three are free for house guests. Towels, soap and a hairdryer wait in the changing rooms.</p>
        </SectionHead>
        <ul data-stagger className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {baths.map((b) => (
            <li key={b.name} className="flex flex-col gap-6 rounded-tile bg-white p-6 sm:p-10">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-2">
                  <p className="t-meta text-slate">{b.what}</p>
                  <h3 className="t-h3">{b.name}</h3>
                </div>
                <span lang="ja" aria-hidden="true" className="font-mincho text-[4rem] leading-none text-shu">{b.kanji}</span>
              </div>
              <p className="grow text-slate">{b.text}</p>
              <ul className="flex flex-col gap-2.5 border-t border-frost pt-6">
                <li className="flex items-center gap-3 font-medium"><TemperatureIcon size={20} className="text-shu" />{b.temp}</li>
                <li className="flex items-center gap-3 font-medium"><ClockIcon size={20} className="text-shu" />{b.hours}</li>
              </ul>
              <p className="t-small text-slate lg:min-h-11">{b.who}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section id="etiquette" aria-labelledby="etiquette-title" className="section-y bg-white">
      <div className="wrap">
        <SectionHead id="etiquette-title" eyebrow="Etiquette" title="Eight steps, and you know it for life">
          <p>Nobody expects you to be perfect. Wash well, be quiet, and the rest is forgiven.</p>
        </SectionHead>
        <ol className="grid border-frost sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-4 border-t border-frost py-8 sm:pr-8 lg:min-h-72">
              <span aria-hidden="true" className="t-stat text-shu">{i + 1}</span>
              <h3 className="t-card">{s.title}</h3>
              <p className="text-slate">{s.text}</p>
            </li>
          ))}
        </ol>
        <TextLink to="/journal/first-onsen" className="mt-6">Read about a first onsen, minute by minute</TextLink>
      </div>
    </section>

    <section aria-labelledby="careful" className="grid lg:grid-cols-2">
      <div data-drift="0.85" className="relative min-h-90 overflow-hidden bg-mist lg:min-h-0">
        <Photo name="indoor-bath" alt="Steaming indoor bath beside tall windows with snowy trees outside" sizes="(width >= 1024px) 80vw, 160vw" />
      </div>
      <div className="flex flex-col gap-8 px-5 py-18 md:px-8 lg:max-w-165 lg:px-16 lg:py-32">
        <Eyebrow>Good to know</Eyebrow>
        <h2 id="careful" className="t-h2">Tattoos, health and children</h2>
        <dl>
          {careful.map(([k, v]) => (
            <div key={k} className="grid gap-x-6 gap-y-1 border-t border-ink/20 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <dt className="font-semibold">{k}</dt>
              <dd className="text-slate">{v}</dd>
            </div>
          ))}
        </dl>
        <SampleNote>The house and its baths are invented. The etiquette is real and works in most onsen in Japan.</SampleNote>
      </div>
    </section>

    <section aria-labelledby="after" className="section-y on-dark bg-ink text-white">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_40.5rem] lg:gap-24">
        <div className="flex flex-col items-start gap-7">
          <Eyebrow>After the bath</Eyebrow>
          <h2 id="after" className="t-h2">Seven courses, in your yukata</h2>
          <p className="t-intro text-mist">You do not need to dress up for dinner. The kitchen starts at 18:30, and the first thing on the table is a very small bowl of walnut tofu.</p>
          <Button to="/dining" tone="shu">See the menu</Button>
        </div>
        <div data-settle className="relative h-80 overflow-hidden rounded-tile bg-panel md:h-120">
          <Photo name="plating" alt="Chef placing a flower on a plate of sashimi with long chopsticks" sizes="(width >= 1024px) 730px, 112vw" />
        </div>
      </div>
    </section>
  </>
);
