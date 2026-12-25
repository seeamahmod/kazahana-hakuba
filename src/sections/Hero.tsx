import { Kazahana } from "../components/Kazahana";
import { LiftIcon, MountainIcon, PinIcon, TemperatureIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { SnowNumber } from "../components/SnowNumber";
import { Button, Eyebrow } from "../components/ui";
import { report } from "../data/snow";

const rows = [
  { Icon: MountainIcon, label: "Base depth", value: `${report.base} cm` },
  { Icon: LiftIcon, label: "Lifts open", value: "14 of 16" },
  { Icon: TemperatureIcon, label: "Summit temperature", value: report.temperature },
];

export const Hero = () => (
  <section data-section="01" className="relative pt-28 pb-16 lg:pt-35 lg:pb-24">
    <Kazahana />
    <div className="wrap flex flex-col gap-10 lg:gap-16">
      <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_24.5rem] lg:gap-16">
        <h1 className="t-hero max-w-186">Powder days in Hakuba, Japan's Northern Alps</h1>
        <div className="flex max-w-150 flex-col gap-8">
          <p className="t-intro text-slate">A 24-room ski ryokan on the Happo ridge. Ski 36 runs through 11 metres of snow a season, then soak in a cedar onsen at the foot of the last lift.</p>
          <div className="flex flex-wrap gap-3">
            <Button to="/book" tone="shu">Plan your ski trip</Button>
            <Button to="/lift-passes" tone="line" arrow={false}>View lift passes</Button>
          </div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div data-ledge data-settle className="relative h-105 overflow-hidden rounded-tile bg-mist md:col-span-2 md:h-140 lg:col-span-1 lg:row-span-2 lg:h-auto">
          <Photo priority name="hero-ridge" alt="Skier in deep powder above the snow covered peaks of the Northern Alps" sizes="(width >= 1366px) 1030px, (width >= 1024px) 62vw, 100vw" className="max-sm:object-[78%_50%]" />
          <p data-float="0.8" className="absolute bottom-4 left-4 flex items-center gap-2 rounded-chip bg-white py-2.5 pr-4 pl-3 text-sm leading-[1.143] font-medium lg:bottom-7.25 lg:left-6">
            <PinIcon className="text-shu" />
            Happo ridge · 1,840 m top station
          </p>
        </div>
        <section data-ledge aria-label="Snow report" className="on-dark flex flex-col gap-6 rounded-tile bg-ink p-6 text-white sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <Eyebrow>Live snow report</Eyebrow>
            <p className="text-sm leading-[1.143] font-medium text-steel">{report.time}</p>
          </div>
          <div className="flex items-end gap-3">
            <SnowNumber value={report.newSnow} />
            <p className="pb-0 leading-[1.375] text-mist">
              cm of new snow
              <br />
              in the last 24 hours
            </p>
          </div>
          <dl>
            {rows.map(({ Icon, label, value }) => (
              <div key={label} className="flex items-center justify-between border-t border-ridge pt-3.25 pb-3.5 leading-[1.375]">
                <dt className="flex items-center gap-2.5 text-mist">
                  <Icon size={20} />
                  {label}
                </dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div data-ledge className="on-dark flex flex-col items-start gap-5 rounded-tile bg-shu p-6 text-white sm:p-8">
          <Eyebrow mark="bg-white">Season 2026/27</Eyebrow>
          <p className="t-question">Lifts spin from 12 December to 6 April. Early March is our quiet powder secret.</p>
          <Button to="/journal/when-to-come" tone="white">Check dates</Button>
        </div>
      </div>
    </div>
  </section>
);
