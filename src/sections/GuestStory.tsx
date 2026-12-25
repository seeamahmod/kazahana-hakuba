import { useRef, useState, type TouchEvent } from "react";
import { StarIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Arrows } from "../components/Rail";
import { Eyebrow } from "../components/ui";
import { guests } from "../data/guests";

const figures = [
  ["4.9", "Average from 1,240 guest reviews"],
  ["62%", "Of our guests come back the next winter"],
];
/** Shorter sideways moves of the finger are taps or scrolling. */
const SWIPE = 48;

export function GuestStory() {
  const [at, setAt] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const move = (by: -1 | 1) => setAt((n) => Math.min(guests.length - 1, Math.max(0, n + by)));

  const start = (e: TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const end = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
  };
  const shown = (i: number) => `transition-[opacity,visibility] duration-500 ${i === at ? "" : "invisible opacity-0"}`;

  return (
    <section data-section="08" aria-labelledby="guest-title" className="section-y">
      <div onTouchStart={start} onTouchEnd={end} className="wrap grid touch-pan-y items-center gap-10 lg:grid-cols-[30.5rem_minmax(0,1fr)] lg:gap-24">
        <div data-drift="0.9" className="relative h-105 overflow-hidden rounded-tile bg-mist md:h-150 lg:h-146">
          <div data-layer className="absolute inset-0 origin-top lg:origin-center">
            {/* Only the neighbours are loaded ahead, the rest waits until the reader gets there. */}
            {guests.map((g, i) => (
              <div key={g.name} aria-hidden={i !== at} className={`absolute inset-0 ${shown(i)}`}>
                {Math.abs(i - at) < 2 && <Photo name={g.photo} alt={g.alt} sizes="(width >= 1024px) 660px, 110vw" className={i === 0 ? "origin-top max-lg:object-top lg:origin-center lg:scale-[1.137]" : ""} />}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-8 lg:gap-10">
          <div className="relative">
            <h2 id="guest-title">
              <Eyebrow>Guest stories</Eyebrow>
            </h2>
            <div className="absolute top-1/2 right-0 -translate-y-1/2">
              <Arrows small noun="story" atStart={at === 0} atEnd={at === guests.length - 1} onMove={move} />
            </div>
          </div>
          <p role="img" aria-label="Five out of five stars" className="flex gap-1 text-shu">
            {[0, 1, 2, 3, 4].map((i) => (
              <StarIcon key={i} size={20} />
            ))}
          </p>
          <div aria-live="polite" className="grid">
            {guests.map((g, i) => (
              <figure key={g.name} aria-hidden={i !== at} className={`col-start-1 row-start-1 flex flex-col gap-8 lg:gap-10 ${shown(i)}`}>
                <blockquote className="t-lead max-w-154">“{g.quote}”</blockquote>
                <figcaption className="flex flex-col gap-1">
                  <span className="text-lg leading-6 font-semibold">{g.name}</span>
                  <span className="text-slate">{g.from}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <dl className="flex flex-wrap gap-x-12 gap-y-6 border-t border-frost pt-8">
            {figures.map(([n, text]) => (
              <div key={n} className="flex flex-col-reverse gap-1.5">
                <dt className="t-small text-slate">{text}</dt>
                <dd className="t-mid">{n}</dd>
              </div>
            ))}
          </dl>
          <p className="t-small -mt-5 text-slate">Sample guests and sample figures for a concept website.</p>
        </div>
      </div>
    </section>
  );
}
