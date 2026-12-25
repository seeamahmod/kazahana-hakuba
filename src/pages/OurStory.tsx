import { KanjiDraw } from "../components/KanjiDraw";
import { Kazahana } from "../components/Kazahana";
import { SectionHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, SampleNote, TextLink } from "../components/ui";
import { promises, timeline } from "../data/story";

export const OurStory = () => (
  <>
    <div className="relative">
      <Kazahana flakes={14} />
      <header className="bg-white pt-28 pb-14 lg:pt-41 lg:pb-24">
        <div className="wrap grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_40rem] lg:gap-16">
          <div className="flex flex-col gap-8 lg:gap-10">
            <Eyebrow>Our story</Eyebrow>
            <h1 className="t-page">Wind, flower, and a very old spring</h1>
            <p className="t-intro max-w-130 text-slate">風 is wind. 花 is flower. Together they are the snow that dances through a clear sky, and the name of a house that two families keep warm.</p>
          </div>
          <KanjiDraw className="w-full max-w-160 text-shu" />
        </div>
      </header>

      <div className="wrap -mb-12 pt-0">
        <div data-ledge data-settle className="relative h-72 overflow-hidden rounded-tile bg-mist md:h-120">
          <Photo priority name="hero-ridge" alt="Snow covered peaks of the Northern Alps under a blue sky" sizes="(width >= 1366px) 1480px, 112vw" className="object-[50%_40%]" />
        </div>
      </div>
    </div>

    <section aria-labelledby="years" className="section-y mt-12">
      <div className="wrap">
        <SectionHead id="years" eyebrow="Since 1961" title="Six guests, then a few more">
          <TextLink to="/journal/what-is-kazahana">What is kazahana?</TextLink>
        </SectionHead>
        <ol>
          {timeline.map(([year, title, text]) => (
            <li key={year} className="grid gap-x-8 gap-y-2 border-t border-ink/20 py-7 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1.3fr)] md:items-baseline lg:grid-cols-[18rem_minmax(0,1fr)_minmax(0,1.2fr)] lg:py-9">
              <span className="t-stat text-shu">{year}</span>
              <h3 className="t-title">{title}</h3>
              <p className="text-slate">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section aria-labelledby="promises" className="section-y on-dark bg-ink text-white">
      <div className="wrap">
        <SectionHead light id="promises" eyebrow="How we work" title="Three words on the kitchen wall" />
        <ul data-stagger className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {promises.map((p) => (
            <li key={p.kanji} className="flex flex-col gap-5 border-t border-ridge pt-6">
              <span lang="ja" aria-hidden="true" className="font-mincho text-[6rem] leading-none text-[#dd5f48] lg:text-[9rem]">{p.kanji}</span>
              <h3 className="t-h3">{p.title}</h3>
              <p className="t-small text-steel">{p.reading}</p>
              <p className="max-w-90 text-mist">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="name-place" className="section-y bg-white">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
        <div data-drift="0.85" className="relative h-90 overflow-hidden rounded-tile bg-mist md:h-140">
          <Photo name="torii" alt="Stone steps leading to a torii gate in an autumn forest" sizes="(width >= 1024px) 700px, 110vw" />
        </div>
        <div className="flex flex-col items-start gap-7">
          <Eyebrow>The place</Eyebrow>
          <h2 id="name-place" className="t-h2">Hakuba means white horse</h2>
          <div className="flex flex-col gap-4 text-slate">
            <p>In late spring, when the snow melts on Mount Shirouma, a dark patch in the shape of a horse appears on the slope. Farmers in the valley read it as a sign to get their fields ready.</p>
            <p>The mountain took its name from that horse. Read the same two characters another way and you get Hakuba, the village.</p>
            <p>An old salt road also came through these hills. For centuries people carried salt and fish from the Sea of Japan to Matsumoto. You can still walk parts of it, and in summer we do.</p>
          </div>
          <Button to="/summer" tone="line">Walk with us in summer</Button>
          <SampleNote>The house, the families and the years are invented. The white horse and the salt road are real.</SampleNote>
        </div>
      </div>
    </section>
  </>
);
