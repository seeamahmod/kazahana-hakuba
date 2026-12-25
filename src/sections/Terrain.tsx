import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { RailTrack, useRail } from "../components/Rail";
import { Button, Eyebrow } from "../components/ui";
import type { PhotoName } from "../data/photos";

const cards: { no: string; title: string; text: string; meta: string; photo: PhotoName; alt: string; to: string }[] = [
  { no: "01", title: "Groomed cruisers", text: "Wide corduroy pistes on the Sakka face, groomed every night. Best for first days back on skis.", meta: "Green and blue · 14 runs", photo: "groomed-piste", alt: "Freshly groomed slope under a chairlift with mountains behind", to: "/trail-map?face=sakka" },
  { no: "02", title: "Birch tree runs", text: "Gladed lines through white birch on the Kokusai side. Deep, quiet and sheltered on stormy days.", meta: "Red and black · 9 runs", photo: "birch-trees", alt: "Snowboarder riding between white birch trees in falling snow", to: "/trail-map?face=kokusai" },
  { no: "03", title: "Night skiing", text: "Four floodlit runs stay open until 21:00, with hot amazake at the base station.", meta: "Blue · 4 runs · until 21:00", photo: "night-skiing", alt: "Floodlit slope at night with one skier and the valley lights below", to: "/trail-map?night=1" },
];
const card = "w-[78vw] max-w-96 shrink-0 snap-start md:w-96";

export function Terrain() {
  const { rail, arrows } = useRail();
  return (
    <section data-section="04" aria-labelledby="terrain-title" className="section-y overflow-hidden">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-10 lg:pb-16">
        <div className="flex flex-col gap-6">
          <Eyebrow>The mountain</Eyebrow>
          <h2 id="terrain-title" className="t-h2 max-w-137">Ski terrain in Hakuba for every level</h2>
        </div>
        {arrows}
      </div>
      <RailTrack railRef={rail} label="Terrain">
        {cards.map((c) => (
          <li key={c.no} className={card}>
            <Link to={c.to} className="group flex flex-col gap-6">
              <span data-settle className="relative block h-90 overflow-hidden rounded-tile bg-mist md:h-110">
                <Photo name={c.photo} alt={c.alt} sizes="(width >= 768px) 384px, 78vw" />
              </span>
              <span className="flex flex-col gap-3">
                <span className="flex items-center justify-between">
                  <span className="t-title transition-colors duration-300 group-hover:text-shu">{c.title}</span>
                  <span className="t-index text-shu">{c.no}</span>
                </span>
                <span className="text-slate">{c.text}</span>
                <span className="t-meta text-steel">{c.meta}</span>
              </span>
            </Link>
          </li>
        ))}
        <li className={`${card} on-dark flex min-h-130 flex-col items-start justify-between gap-8 rounded-tile bg-ink p-7 text-white md:h-140 md:p-10`}>
          <div className="flex flex-col gap-5">
            <Eyebrow>04 · Ski school</Eyebrow>
            <h3 className="t-h3">Private lessons and guided backcountry in English and Japanese</h3>
            <p className="text-mist">Certified SAJ and CSIA instructors. Kids from age 4, adults of every level, avalanche gear included on guided days.</p>
          </div>
          <Button to="/ski-school" tone="shu">Book a lesson</Button>
        </li>
      </RailTrack>
    </section>
  );
}
