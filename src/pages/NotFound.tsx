import { Kazahana } from "../components/Kazahana";
import { Button, Eyebrow, Tategaki } from "../components/ui";

export const NotFound = () => (
  <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-40">
    <Kazahana flakes={18} />
    <div className="wrap flex items-end justify-between gap-8">
      <div className="flex flex-col items-start gap-8">
        <Eyebrow>404</Eyebrow>
        <h1 className="t-hero max-w-200">This page has melted</h1>
        <p className="t-intro max-w-130 text-slate">Or the wind took it over the ridge. The lifts, the baths and the soba are all still here.</p>
        <div className="flex flex-wrap gap-3">
          <Button to="/" tone="shu">Back to the start</Button>
          <Button to="/trail-map" tone="line" arrow={false}>Open the trail map</Button>
        </div>
      </div>
      <Tategaki className="text-[4rem] text-shu max-md:hidden lg:text-[7rem]">雪解</Tategaki>
    </div>
  </section>
);
