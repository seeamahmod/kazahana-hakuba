import { Link } from "react-router-dom";
import { PageHead, SectionHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { RoomTable } from "../components/RoomTable";
import { Button, Eyebrow, SampleNote, TextLink } from "../components/ui";
import { roomMeta, rooms } from "../data/rooms";
import { yen } from "../lib/format";

/** The first rooms get a wide card each, the others share two rows. */
const WIDE = 3;

const day: [string, string, string][] = [
  ["06:00", "The baths open", "Steam, dark sky, nobody talks. The best hour in the house."],
  ["07:00", "Breakfast", "Grilled fish and rice, or eggs and sourdough. Seats by the window go first."],
  ["08:00", "The Sakka chair starts", "Forty steps from the ski door to the first lift."],
  ["12:30", "Soba", "Ski to the counter, eat, ski on."],
  ["15:00", "Your room is ready", "Tea and a small sweet on the table, yukata in the basket."],
  ["18:30", "Kaiseki", "Seven courses, two hours. We lay out your futon in the meantime."],
  ["21:00", "Lights out on the slope", "The last skier comes home. The bath is open for two more hours."],
];

export const Ryokan = () => (
  <>
    <PageHead eyebrow="Stay" kanji="宿" title="A ryokan with a ski door" intro="24 rooms, tatami underfoot, cedar all around and the first lift forty steps away. Every room price is for the whole room and includes breakfast and the onsen.">
      <Button to="/book" tone="shu">Check dates</Button>
    </PageHead>

    <section aria-label="Rooms" className="wrap flex flex-col gap-4 pb-18 md:gap-6 lg:pb-32">
      {rooms.slice(0, WIDE).map((r, i) => (
        <article key={r.slug} data-reveal className="group relative grid overflow-hidden rounded-tile bg-white lg:h-120 lg:grid-cols-12">
          <div className={`relative h-72 overflow-hidden bg-mist md:h-96 lg:h-full ${i === 1 ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}`}>
            <Photo priority={i === 0} name={r.photo} alt={r.photoAlt} sizes="(width >= 1366px) 770px, (width >= 1024px) 58vw, 100vw" className="transition-transform duration-1000 ease-out-soft group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-5">
            <div className="flex items-start justify-between gap-6">
              <div className="flex flex-col gap-4">
                <p className="t-meta text-slate">{roomMeta(r)}</p>
                <h2 className="t-h3">
                  <Link to={`/ryokan/${r.slug}`} className="after:absolute after:inset-0">{r.name}</Link>
                </h2>
                <p className="max-w-90 text-slate">{r.short}</p>
              </div>
              <span lang="ja" aria-hidden="true" className="font-mincho text-[4rem] leading-none text-shu">{r.kanji}</span>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-frost pt-6">
              <p className="flex flex-col gap-1">
                <span className="t-small text-slate">from, per night</span>
                <span className="t-mid">{yen(r.rate)}</span>
              </p>
              <p className="t-small text-slate">{r.count} of our 24 rooms</p>
            </div>
          </div>
        </article>
      ))}
      <ul className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-6">
        {rooms.slice(WIDE).map((r, i) => (
          <li key={r.slug} data-reveal className={`group relative flex flex-col overflow-hidden rounded-tile bg-white ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "md:max-lg:col-span-2" : ""}`}>
            <div className={`relative h-72 overflow-hidden bg-mist ${i < 2 ? "lg:h-90" : ""} ${i === 4 ? "md:max-lg:h-96" : ""}`}>
              <Photo name={r.photo} alt={r.photoAlt} sizes={`(width >= 1024px) ${i < 2 ? 660 : 440}px, (width >= 768px) ${i === 4 ? 100 : 50}vw, 100vw`} className="transition-transform duration-1000 ease-out-soft group-hover:scale-[1.03]" />
            </div>
            <div className="flex grow flex-col justify-between gap-8 p-6 sm:p-8">
              <div className="flex items-start justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <p className="t-meta text-slate">{roomMeta(r)}</p>
                  <h2 className="t-h3">
                    <Link to={`/ryokan/${r.slug}`} className="after:absolute after:inset-0">{r.name}</Link>
                  </h2>
                  <p className="max-w-90 text-slate">{r.short}</p>
                </div>
                <span lang="ja" aria-hidden="true" className="font-mincho text-[4rem] leading-none text-shu">{r.kanji}</span>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-frost pt-6">
                <p className="flex flex-col gap-1">
                  <span className="t-small text-slate">from, per night</span>
                  <span className="t-mid">{yen(r.rate)}</span>
                </p>
                <p className="t-small text-slate">{r.count} of our 24 rooms</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="compare" className="section-y bg-white">
      <div className="wrap">
        <SectionHead id="compare" eyebrow="Side by side" title="Eight rooms on one page">
          <p>Peak nights are 26 December to 5 January and Fridays and Saturdays in February.</p>
        </SectionHead>
        <RoomTable />
        <div className="pt-8">
          <SampleNote>Sample rooms and sample prices. Consumption tax is included. Hakuba's accommodation tax would come on top, per person and night, and depends on the room price.</SampleNote>
        </div>
      </div>
    </section>

    <section aria-labelledby="day" className="section-y">
      <div className="wrap grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
        <div className="flex flex-col items-start gap-6 lg:sticky lg:top-24 lg:self-start">
          <Eyebrow>One day</Eyebrow>
          <h2 id="day" className="t-h2">From steam to steam</h2>
          <p className="text-slate">A ryokan has a rhythm. You can follow it, or sleep until eleven.</p>
          <TextLink to="/onsen">Onsen hours and etiquette</TextLink>
        </div>
        <ol>
          {day.map(([time, title, text]) => (
            <li key={time} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-6 gap-y-2 sm:grid-cols-[8rem_minmax(0,1fr)] border-t border-ink/20 py-6 lg:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.3fr)] lg:items-baseline">
              <span className="t-mid text-shu max-sm:text-[2.25rem]">{time}</span>
              <h3 className="t-card pt-2">{title}</h3>
              <p className="col-start-2 text-slate lg:col-start-3">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section aria-labelledby="house" className="section-y on-dark bg-ink text-white">
      <div className="wrap">
        <SectionHead light id="house" eyebrow="New to a ryokan?" title="Small things that help" />
        <dl data-stagger className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["靴", "Shoes stop at the step", "Slippers in the corridors, socks or bare feet on tatami. The toilet has slippers of its own."],
            ["帯", "Left over right", "Wrap your yukata with the left side on top. The other way round is for funerals."],
            ["茶", "Tea first", "Somebody will show you the room and pour tea. It takes five minutes and it is a good start."],
            ["礼", "No tips", "Tipping is not a habit in Japan. If you want to say thank you, say it. Or come back."],
          ].map(([k, h, p]) => (
            <div key={h} className="flex flex-col gap-4 border-t border-ridge pt-6">
              <span lang="ja" aria-hidden="true" className="font-mincho text-[3rem] leading-none text-[#dd5f48]">{k}</span>
              <dt className="t-card">{h}</dt>
              <dd className="text-mist">{p}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  </>
);
