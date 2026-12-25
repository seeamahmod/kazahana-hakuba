import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Eyebrow, Tategaki } from "../components/ui";
import { articles } from "../data/journal";
import { longDate } from "../lib/dates";

export const Journal = () => {
  const [lead, ...rest] = articles;
  return (
    <>
      <header className="pt-28 pb-10 lg:pt-41 lg:pb-14">
        <div className="wrap flex items-end justify-between gap-8">
          <div className="flex flex-col gap-8">
            <Eyebrow>Journal</Eyebrow>
            <h1 className="t-page max-w-210">Notes on snow, steam and noodles</h1>
          </div>
          <p className="t-intro max-w-98 text-slate max-lg:hidden">Short pieces from the house. Written by people who live here, for people who are coming.</p>
        </div>
      </header>
      <section aria-label="Articles" className="wrap pb-18 lg:pb-32">
        <Link to={`/journal/${lead.slug}`} className="on-dark group grid overflow-hidden rounded-tile bg-ink text-white lg:grid-cols-[minmax(0,1fr)_40.5rem]">
          <span className="flex flex-col justify-between gap-12 p-6 sm:p-10 lg:p-14">
            <span className="t-label text-mist">{lead.topic} · {lead.minutes} min</span>
            <span className="flex flex-col gap-5">
              <span className="t-cta" role="heading" aria-level={2}>{lead.title}</span>
              <span className="t-intro max-w-120 text-mist">{lead.lead}</span>
              <span className="inline-flex items-center gap-2 font-semibold">
                Read <ArrowUpRightIcon className="text-[#dd5f48]" />
              </span>
            </span>
          </span>
          <span className="relative min-h-80 overflow-hidden md:min-h-120 lg:min-h-150">
            <Photo priority name={lead.photo} alt={lead.alt} sizes="(width >= 1024px) 650px, 100vw" className="transition-transform duration-1000 ease-out-soft group-hover:scale-[1.03]" />
            <Tategaki className="absolute top-8 right-8 text-[2.5rem] text-white">{lead.kanji}</Tategaki>
          </span>
        </Link>
        <ul className="pt-6 lg:pt-10">
          {rest.map((a) => (
            <li key={a.slug} className="border-b border-ink/20">
              <Link to={`/journal/${a.slug}`} className="group grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-5 gap-y-3 py-6 md:grid-cols-[4rem_14rem_minmax(0,1fr)_auto] md:gap-x-8 lg:gap-x-12 lg:py-8">
                <span className="t-index text-shu max-md:hidden">{a.no}</span>
                <span className="relative h-24 overflow-hidden rounded-chip bg-mist md:h-36">
                  <Photo name={a.photo} alt="" sizes="224px" />
                </span>
                <span className="flex flex-col gap-2.5">
                  <span className="t-small text-slate">{a.topic} · {a.minutes} min · {longDate(a.date)}</span>
                  <span role="heading" aria-level={2} className="t-h3 transition-colors duration-300 group-hover:text-shu">{a.title}</span>
                  <span className="max-w-140 text-slate max-md:hidden">{a.lead}</span>
                </span>
                <Tategaki className="self-start text-[1.75rem] text-shu max-md:hidden">{a.kanji}</Tategaki>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};
