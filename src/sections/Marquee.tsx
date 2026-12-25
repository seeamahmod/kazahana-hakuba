import { SnowflakeIcon } from "../components/icons";

const facts = ["11 metres of snow a season", "36 runs on 3 faces", "Night skiing until 21:00", "Cedar onsen", "45 minutes from Nagano Station", "English speaking ski school"];

export const Marquee = () => (
  <section data-section="02" aria-label="Kazahana in short" className="overflow-hidden bg-ink py-7 text-white">
    <div className="marquee-track flex w-max animate-[marquee_48s_linear_infinite] hover:[animation-play-state:paused]">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
          {facts.map((f) => (
            <li key={f} className="flex items-center gap-10 pr-10 font-display text-[2rem] leading-10 font-medium tracking-[0.02em] whitespace-nowrap uppercase lg:text-[2.5rem]">
              {f}
              <SnowflakeIcon size={24} className="text-shu" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);
