import { KanjiDraw } from "../components/KanjiDraw";
import { Button, Eyebrow } from "../components/ui";

const stats = [
  ["1,840", "m", "Top station on the Happo ridge"],
  ["36", "runs", "Across three faces, from green to black"],
  ["11", "m", "Average snowfall each winter"],
  ["24", "rooms", "Ryokan rooms and chalet lofts"],
];

export const About = () => (
  <section data-section="03" aria-labelledby="about-title" className="section-y bg-white">
    <div className="wrap flex flex-col gap-14 lg:gap-18">
      <div className="grid gap-12 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-24">
        <div className="flex flex-col gap-6">
          <Eyebrow>Our name</Eyebrow>
          <KanjiDraw className="w-64 text-shu lg:w-80 lg:max-w-none" />
          <p className="max-w-72 text-slate">Kaza·hana: snowflakes that dance through a clear blue sky.</p>
        </div>
        <div data-reveal className="flex flex-col items-start gap-8 lg:gap-10">
          <h2 id="about-title" className="t-lead max-w-204">
            We are a small, family run mountain resort in Hakuba Valley, Nagano. Our lifts, our ryokan and our kitchen sit on one ridge, so a powder morning, a long lunch of soba and an evening in the onsen are all a short walk apart.
          </h2>
          <Button to="/our-story" tone="line">Read our story</Button>
        </div>
      </div>
      <dl data-stagger className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {stats.map(([n, unit, text]) => (
          <div key={text} className="flex flex-col-reverse justify-end gap-3 lg:gap-4 lg:pt-6">
            <dt className="text-slate">{text}</dt>
            <dd className="flex items-end gap-2">
              <span className="t-stat">{n}</span>
              <span className="t-unit text-shu">{unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
