import { Kazahana } from "../components/Kazahana";
import { LevelMark } from "../components/LevelMark";
import { SectionHead } from "../components/PageHead";
import { SeasonChart } from "../components/SeasonChart";
import { Stake } from "../components/Stake";
import { Eyebrow, SampleNote, TextLink } from "../components/ui";
import { faces, lifts, liftsOpen, runs } from "../data/mountain";
import { outlook, report, stations } from "../data/snow";

const facts = [
  ["New snow, 24 hours", `${report.newSnow}`, "cm"],
  ["Base depth, top", `${report.base}`, "cm"],
  ["Lifts open", `${liftsOpen}`, `of ${lifts.length}`],
  ["Summit", "-9", "°C"],
];

export const SnowReport = () => (
  <>
    <header className="on-dark relative overflow-hidden bg-ink pt-28 pb-14 text-white lg:pt-41 lg:pb-0">
      <Kazahana flakes={10} />
      <div className="wrap grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-24">
        <div className="flex flex-col gap-8 lg:gap-10 lg:pb-20">
          <Eyebrow>Sample snow report · {report.time}</Eyebrow>
          <h1 className="t-page max-w-190">{"Snow report: 48\u00a0cm since yesterday"}</h1>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ridge pt-8 sm:grid-cols-4">
            {facts.map(([k, v, u]) => (
              <div key={k} className="flex flex-col-reverse justify-end gap-2">
                <dt className="t-small text-mist">{k}</dt>
                <dd className="flex items-end gap-2">
                  <span className="t-stat">{v}</span>
                  <span className="t-unit text-mist">{u}</span>
                </dd>
              </div>
            ))}
          </dl>
          <SampleNote dark>These are sample figures for a resort that does not exist. Do not use them to plan a day in the mountains.</SampleNote>
        </div>
        <Stake depth={report.base} fresh={report.newSnow} />
      </div>
    </header>

    <section aria-labelledby="stations" className="section-y bg-white">
      <div className="wrap">
        <SectionHead id="stations" eyebrow="By height" title="Three stakes, three winters">
          <p>1,080 metres of height make a big difference. It can rain on the terrace while the top station disappears in powder.</p>
        </SectionHead>
        <div className="grid gap-6 lg:grid-cols-3">
          {stations.map((s) => (
            <article key={s.name} className="flex flex-col gap-6 border-t-2 border-ink pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="t-card">{s.name}</h3>
                <p className="t-index text-shu">{s.height.toLocaleString("en-US")} m</p>
              </div>
              <p className="flex items-end gap-2">
                <span className="t-new">{s.depth}</span>
                <span className="t-unit pb-3 text-slate">cm</span>
              </p>
              <dl>
                {[["New in 24 hours", `${s.day} cm`], ["New in 72 hours", `${s.three} cm`], ["Temperature", `${s.temp}°C`], ["Wind", s.wind], ["Surface", s.surface]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-t border-frost py-2.5">
                    <dt className="text-slate">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section aria-labelledby="outlook" className="section-y">
      <div className="wrap">
        <SectionHead id="outlook" eyebrow="Outlook" title="Tomorrow: snow from a blue sky?">
          <p>Clear and windy on the ridge after a storm. That is kazahana weather.</p>
        </SectionHead>
        <ul className="grid gap-px overflow-hidden rounded-tile border border-frost bg-frost sm:grid-cols-2 lg:grid-cols-4">
          {outlook.map((o) => (
            <li key={o.day} className="flex flex-col gap-5 bg-white p-6 lg:p-8">
              <h3 className="t-meta text-slate">{o.day}</h3>
              <p className="t-card lg:min-h-13">{o.sky}</p>
              <p className="t-h3">{o.snow}</p>
              <p className="t-small text-slate">
                Top {o.top}°C, base {o.base}°C
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="season" className="section-y bg-white">
      <div className="wrap">
        <SectionHead id="season" eyebrow="Season" title="How a winter grows">
          <p>Point at a week, or use the arrow keys. Most of the snow falls between mid December and early February. The base is deepest at the end of February.</p>
        </SectionHead>
        <SeasonChart />
      </div>
    </section>

    <section aria-labelledby="open" className="section-y">
      <div className="wrap">
        <SectionHead id="open" eyebrow="Open and closed" title="What turns this morning">
          <TextLink to="/trail-map">See the runs on the map</TextLink>
        </SectionHead>
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-6">
          {faces.map((f) => {
            const own = lifts.filter((l) => l.face === f.id);
            return (
              <div key={f.id}>
                <h3 className="t-card flex items-baseline justify-between pb-4">
                  {f.name}
                  <span className="t-small font-normal text-slate">
                    {own.filter((l) => l.open).length} of {own.length} lifts
                  </span>
                </h3>
                <ul className="border-b border-frost">
                  {own.map((l) => (
                    <li key={l.name} className="flex items-center justify-between gap-4 border-t border-frost py-2.5">
                      <span>{l.name}</span>
                      <span className={`t-small flex items-center gap-2 font-semibold ${l.open ? "" : "text-shu-deep"}`}>
                        <span aria-hidden="true" className={`size-2 ${l.open ? "bg-run-green" : "bg-shu"}`} />
                        {l.open ? "Open" : l.note}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="t-small flex flex-wrap items-center gap-x-2 gap-y-1 pt-4 text-slate">
                  Groomed last night:
                  {runs.filter((r) => r.face === f.id && r.groomed).slice(0, 4).map((r) => (
                    <span key={r.no} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <LevelMark level={r.level} className="size-2.5" />
                      {r.name}
                    </span>
                  ))}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    <section aria-labelledby="avalanche" className="bg-white py-14 lg:py-20">
      <div className="wrap grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_24.5rem] lg:gap-16">
        <h2 id="avalanche" className="t-h2 max-w-190 text-balance text-shu">Going beyond the ropes? Read the real bulletin.</h2>
        <p className="text-slate">
          The{" "}
          <a href="https://nadare.jp" target="_blank" rel="noopener noreferrer" className="link-inline font-semibold text-ink">
            Japan Avalanche Network
          </a>{" "}
          publishes avalanche information for the Hakuba area in winter. Every resort in the valley has its own rules for its gates, and some have no gate at all.
        </p>
      </div>
    </section>
  </>
);
