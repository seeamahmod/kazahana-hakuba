import { LevelMark } from "../components/LevelMark";
import { PageHead, SectionHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, SampleNote, Tategaki, TextLink } from "../components/ui";
import { faces, levelCount, levels, lifts, runs, type FaceId } from "../data/mountain";
import type { PhotoName } from "../data/photos";

const facePhotos: Record<FaceId, [PhotoName, string]> = {
  sakka: ["groomed-piste", "Freshly groomed slope under a chairlift with mountains behind"],
  kokusai: ["birch-trees", "Snowboarder riding between white birch trees in falling snow"],
  kita: ["lone-ridge", "One person standing on a snowy ridge above pale mountains"],
};
const LOW = 700;
const HIGH = 1900;
const pct = (m: number) => ((m - LOW) / (HIGH - LOW)) * 100;
const marks = [
  { m: 1840, name: "Top station", text: "The view, and the wind" },
  { m: 1400, name: "Mid station", text: "Soup, sun terrace, ski patrol" },
  { m: 760, name: "Ryokan", text: "Ski door, rental, onsen" },
];

export const Mountain = () => (
  <>
    <PageHead eyebrow="The mountain" kanji="山" title="One ridge, three faces, 36 runs" intro="From the 1,840 m top station you can ski 1,080 metres down to your own front door. Each face has its own weather, its own light and its own friends.">
      <div className="flex flex-wrap gap-3">
        <Button to="/trail-map" tone="shu">Open the trail map</Button>
        <Button to="/snow-report" tone="line" arrow={false}>Snow report</Button>
      </div>
    </PageHead>

    <section aria-label="Heights" className="wrap">
      <div data-settle className="on-dark relative h-130 overflow-hidden rounded-tile bg-ink text-white lg:h-160">
        <Photo priority name="skier-peaks" alt="Skier throwing up powder below dark, snow covered peaks" sizes="(width >= 1366px) 1480px, 112vw" className="object-[50%_70%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-ink/70 to-transparent to-70%" />
        <ul>
          {marks.map((k) => (
            <li key={k.m} className="absolute inset-x-0 flex items-start gap-4 border-t border-white/50 px-5 pt-2 sm:gap-6 lg:px-10" style={{ top: `${8 + (1 - (k.m - 760) / 1080) * 68}%` }}>
              <span className="t-stat">{k.m.toLocaleString("en-US")}</span>
              <span className="flex flex-col pt-1.5">
                <span className="font-semibold">{k.name}</span>
                <span className="t-small text-mist">{k.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="faces" className="section-y">
      <div className="wrap">
        <SectionHead id="faces" eyebrow="Three faces" title="Choose by weather, not by habit">
          <p>Sun on the Sakka face in the morning, birches when it snows, the ridge when the sky opens. Most guests ski all three in a day.</p>
        </SectionHead>
        <div className="flex flex-col">
          {faces.map((f) => {
            const own = runs.filter((r) => r.face === f.id);
            const [photo, alt] = facePhotos[f.id];
            return (
              <article key={f.id} data-reveal className="grid gap-6 border-t border-ink/20 py-8 md:grid-cols-[4.5rem_minmax(0,1fr)_18rem] lg:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)_24rem] lg:gap-12 lg:py-12">
                <Tategaki className="text-[2rem] text-shu max-md:hidden lg:text-[2.75rem]">{f.kanji}</Tategaki>
                <div className="flex flex-col gap-4">
                  <p className="t-meta text-slate">{f.aspect}</p>
                  <h3 className="t-h3">{f.name}</h3>
                  <p className="t-intro text-slate">{f.title}</p>
                </div>
                <div className="flex flex-col items-start gap-5 md:col-start-2 lg:col-start-auto">
                  <p className="text-slate">{f.text}</p>
                  <ul aria-label={`${own.length} runs`} className="flex flex-wrap gap-1.5">
                    {own.map((r) => (
                      <li key={r.no} title={`${r.no} ${r.name}`}>
                        <LevelMark level={r.level} className="size-4" />
                        <span className="sr-only">{`${r.name}, ${r.level}`}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="t-small text-slate">{levels.filter((l) => levelCount(l.id, f.id)).map((l) => `${levelCount(l.id, f.id)} ${l.id}`).join(", ")}</p>
                  <p className="font-medium">{f.best}</p>
                  <TextLink to={`/trail-map?face=${f.id}`}>{`Runs on the ${f.name}`}</TextLink>
                </div>
                <div className="relative h-64 overflow-hidden rounded-tile bg-mist md:col-start-3 md:row-span-2 md:row-start-1 md:h-full md:min-h-64 lg:col-start-auto lg:row-auto">
                  <Photo name={photo} alt={alt} sizes="(width >= 768px) 384px, 100vw" className={photo === "groomed-piste" ? "object-top" : photo === "birch-trees" ? "object-[50%_62%]" : ""} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    <section id="lifts" aria-labelledby="lifts-title" className="section-y bg-white">
      <div className="wrap">
        <SectionHead id="lifts-title" eyebrow="Lifts" title="16 ways up">
          <p>Fourteen lifts need a pass. The two carpets at the base are free for everyone, all winter.</p>
        </SectionHead>
        <div role="table" aria-label="Lifts, heights and hours">
          <div role="row" className="t-tiny hidden grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,2.4fr)_9rem_4rem] gap-6 pb-3 text-slate lg:grid">
            {["Lift", "Type", "From 700 to 1,900 m", "Hours", "Ride"].map((h) => (
              <span role="columnheader" key={h}>{h}</span>
            ))}
          </div>
          {lifts.map((l) => (
            <div role="row" key={l.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1.5 border-t border-frost py-3.5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,2.4fr)_9rem_4rem]">
              <span role="rowheader" className="font-semibold">{l.name}</span>
              <span role="cell" className="text-slate max-lg:text-right">{l.type}</span>
              <span role="cell" className="relative h-6 bg-ice max-lg:order-last max-lg:col-span-2">
                <span className="sr-only">{`${l.from} to ${l.to} metres`}</span>
                <span aria-hidden="true" className={`absolute inset-y-0 ${l.face === "sakka" ? "bg-steel" : l.face === "kokusai" ? "bg-slate" : "bg-ink"}`} style={{ left: `${pct(l.from)}%`, width: `max(4px, ${pct(l.to) - pct(l.from)}%)` }} />
                <span aria-hidden="true" className="t-small absolute inset-y-0 flex items-center px-2 leading-none tabular-nums" style={pct(l.to) > 80 ? { right: `${100 - pct(l.from)}%` } : { left: `${pct(l.to)}%` }}>
                  {l.from} to {l.to}
                </span>
              </span>
              <span role="cell" className="t-small tabular-nums">{l.hours}</span>
              <span role="cell" className="t-small tabular-nums max-lg:text-right">{l.minutes} min</span>
            </div>
          ))}
        </div>
        <ul className="t-small flex flex-wrap gap-x-6 gap-y-2 border-t border-frost pt-5 text-slate">
          {[["Sakka", "bg-steel"], ["Kokusai", "bg-slate"], ["Kita", "bg-ink"]].map(([n, c]) => (
            <li key={n} className="flex items-center gap-2">
              <span aria-hidden="true" className={`size-3 ${c}`} />
              {n}
            </li>
          ))}
        </ul>
        <div className="pt-8">
          <SampleNote>Kazahana is an invented resort. Its runs, lifts and times are samples and do not describe any real ski area in Hakuba.</SampleNote>
        </div>
      </div>
    </section>

    <section aria-labelledby="manners" className="section-y">
      <div className="wrap grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow>Manners</Eyebrow>
          <h2 id="manners" className="t-h2">Four things we ask</h2>
          <TextLink to="/journal/before-you-leave-the-ropes">Before you leave the ropes</TextLink>
        </div>
        <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {[
            ["The person below you goes first", "You can see them. They cannot see you. So leave them space."],
            ["Stop at the side", "Below a bump or in a narrow place nobody expects you. Move over, then look at your phone."],
            ["Ropes are not a suggestion", "A closed run is closed for a reason you may not see from the lift."],
            ["If somebody falls, stay", "Mark the place above them with crossed skis, call the patrol, wait."],
          ].map(([h, p], i) => (
            <li key={h} className="flex flex-col gap-3 border-t border-ink/20 pt-5">
              <span aria-hidden="true" className="t-index text-shu">0{i + 1}</span>
              <h3 className="t-card">{h}</h3>
              <p className="text-slate">{p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  </>
);
