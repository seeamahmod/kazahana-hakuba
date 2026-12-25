import { CheckIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, SampleNote } from "../components/ui";
import { packages } from "../data/packages";
import { yen } from "../lib/format";

export const Packages = () => (
  <>
    <PageHead eyebrow="Packages" kanji="旅" title="Hakuba ski packages, already planned" intro="A room, passes and a few good ideas for one price. Four packages, because a fifth would only be more to read." />
    <div className="wrap flex flex-col gap-4 pb-18 md:gap-6 lg:pb-32">
      {packages.map((p, i) => (
        <article key={p.slug} id={p.slug} className="overflow-hidden rounded-tile bg-white">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_24rem]">
            <div data-drift="0.85" className="relative h-64 overflow-hidden bg-mist md:h-90 lg:h-auto">
              <Photo priority={i === 0} name={p.photo} alt={p.alt} sizes="(width >= 1024px) 440px, 110vw" className={p.photo === "kids-ski" ? "object-[50%_60%]" : ""} />
            </div>
            <div className="flex flex-col gap-5 p-6 sm:p-10">
              <div className="flex items-start justify-between gap-6">
                <h2 className="t-h3">{p.name}</h2>
                <span lang="ja" aria-hidden="true" className="font-mincho text-[2.75rem] leading-none text-shu">{p.kanji}</span>
              </div>
              <p className="text-slate">{p.text}</p>
              <ul className="flex flex-col gap-2.5 border-t border-frost pt-5">
                {p.includes.map((x) => (
                  <li key={x} className="flex items-center gap-3 font-medium">
                    <CheckIcon className="shrink-0 text-shu" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-6 bg-ink p-6 text-white sm:p-10">
              <div className="flex flex-col gap-2">
                <p className="t-price">{yen(p.price)}</p>
                <p className="text-mist">{p.unit}</p>
                <p className="t-small pt-3 font-medium">{p.when}</p>
                <p className="t-small text-mist">{p.note}</p>
              </div>
              <Button to={`/book?package=${p.slug}`} tone="shu" className="on-dark self-start">
                Plan this package
              </Button>
            </div>
          </div>
          <ol aria-label={`${p.name}, day by day`} className="grid border-t border-frost sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {p.plan.map(([d, what]) => (
              <li key={d} className="flex gap-4 border-frost px-6 py-3.5 max-lg:border-b sm:px-10 lg:flex-col lg:gap-1.5 lg:border-l lg:px-6 lg:py-6 lg:first:border-l-0">
                <span className="t-index w-10 text-shu">{d.length > 1 ? d : `Day ${d}`.replace("Day ", "0")}</span>
                <span className="t-small font-medium">{what}</span>
              </li>
            ))}
          </ol>
        </article>
      ))}
      <SampleNote>Sample packages and sample prices for a concept. Nothing here can be bought.</SampleNote>
    </div>
  </>
);
