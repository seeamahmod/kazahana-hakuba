import { StarIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";

const figures = [
  ["4.9", "Average from 1,240 guest reviews"],
  ["62%", "Of our guests come back the next winter"],
];

export const GuestStory = () => (
  <section data-section="08" aria-labelledby="guest-title" className="section-y">
    <div className="wrap grid items-center gap-10 lg:grid-cols-[30.5rem_minmax(0,1fr)] lg:gap-24">
      <div data-drift="0.6" className="relative h-105 overflow-hidden rounded-tile bg-mist md:h-150 lg:h-146">
        <Photo name="elena" alt="Elena Marsh smiling in a cream hat and jacket in front of snowy peaks" sizes="(width >= 1024px) 660px, 110vw" className="origin-top max-lg:object-top lg:origin-center lg:scale-[1.137]" />
      </div>
      <figure className="flex flex-col gap-8 lg:gap-10">
        <h2 id="guest-title">
          <Eyebrow>Guest stories</Eyebrow>
        </h2>
        <p role="img" aria-label="Five out of five stars" className="flex gap-1 text-shu">
          {[0, 1, 2, 3, 4].map((i) => (
            <StarIcon key={i} size={20} />
          ))}
        </p>
        <blockquote className="t-lead max-w-154">
          “We came for one week of powder and stayed for three. Fresh snow every morning, the guides knew every birch line, and my kids still talk about the outdoor onsen in the snow.”
        </blockquote>
        <figcaption className="flex flex-col gap-1">
          <span className="text-lg leading-6 font-semibold">Elena Marsh</span>
          <span className="text-slate">Melbourne, Australia · third winter at Kazahana</span>
        </figcaption>
        <dl className="flex flex-wrap gap-x-12 gap-y-6 border-t border-frost pt-8">
          {figures.map(([n, text]) => (
            <div key={n} className="flex flex-col-reverse gap-1.5">
              <dt className="t-small text-slate">{text}</dt>
              <dd className="t-mid">{n}</dd>
            </div>
          ))}
        </dl>
        <p className="t-small -mt-5 text-slate">Sample guest and sample figures for a concept website.</p>
      </figure>
    </div>
  </section>
);
