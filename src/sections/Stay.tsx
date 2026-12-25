import { BowlIcon, HotTubIcon, LiftIcon, TrainIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { RoomRows } from "../components/RoomRows";
import { Button, Eyebrow } from "../components/ui";

const features = [
  { Icon: LiftIcon, text: "Ski in, ski out from the Sakka chair" },
  { Icon: HotTubIcon, text: "Private and shared cedar onsen baths" },
  { Icon: BowlIcon, text: "Nagano kaiseki dinner, seven courses" },
  { Icon: TrainIcon, text: "Free shuttle from Hakuba and Nagano stations" },
];

export const Stay = () => (
  <section data-section="05" aria-labelledby="stay-title" className="section-y bg-white">
    <div className="wrap grid gap-12 lg:grid-cols-[30.5rem_minmax(0,1fr)] lg:items-start lg:gap-12">
      <div className="flex flex-col items-start gap-8 lg:sticky lg:top-24">
        <Eyebrow>Stay</Eyebrow>
        <h2 id="stay-title" className="t-h2 max-w-122">A ski-in ryokan hotel at the foot of the slopes</h2>
        <p className="t-intro text-slate">Tatami floors, linen futons on low cedar beds and windows framed on the ridge. Breakfast is grilled fish, rice and miso, or eggs and sourdough if you prefer.</p>
        <ul className="flex flex-col gap-4">
          {features.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-3.5 font-medium">
              <span className="grid size-10 shrink-0 place-items-center rounded-chip bg-ice">
                <Icon size={20} />
              </span>
              {text}
            </li>
          ))}
        </ul>
        <Button to="/ryokan">See rooms and rates</Button>
      </div>
      <div className="flex min-w-0 flex-col gap-8">
        <div data-settle className="relative h-80 overflow-hidden rounded-tile bg-mist md:h-130">
          <Photo name="tatami-suite" alt="Tatami suite with a low bed and a wide window on snowy mountains" sizes="(width >= 1366px) 784px, (width >= 1024px) 55vw, 100vw" />
        </div>
        <RoomRows />
      </div>
    </div>
  </section>
);
