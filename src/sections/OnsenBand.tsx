import { Link } from "react-router-dom";
import { ArrowUpRightIcon, ClockIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";

export const OnsenBand = () => (
  <section data-section="06" aria-labelledby="onsen-title" data-settle className="relative flex min-h-170 flex-col justify-end overflow-hidden bg-ink pt-72 pb-8 lg:h-200 lg:min-h-0 lg:py-24">
    <Photo name="onsen-dusk" alt="Steaming outdoor onsen between snowy rocks and lanterns at dusk" sizes="100vw" />
    <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/72 to-transparent to-60%" />
    <div className="wrap relative">
      <Link to="/onsen" data-reveal className="group flex max-w-122 flex-col gap-5 rounded-tile bg-white p-6 sm:p-10">
        <Eyebrow>After the last run</Eyebrow>
        <h2 id="onsen-title" className="text-2xl leading-[1.214] font-semibold sm:text-[1.75rem]">Cedar onsen baths and a seven course Nagano dinner</h2>
        <span className="text-slate">Our spring water comes up at 42°C from below the ridge. Soak under falling snow, then sit down to kaiseki with local wasabi, Shinshu beef and Hakuba sake.</span>
        <span className="t-small flex items-center gap-2.5 font-medium">
          <ClockIcon size={20} className="shrink-0 text-shu" />
          Onsen open 06:00 to 23:00 · dinner from 18:30
          <ArrowUpRightIcon className="ml-auto shrink-0 text-shu opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-sm:hidden" />
        </span>
      </Link>
    </div>
  </section>
);
