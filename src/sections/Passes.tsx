import { CheckIcon } from "../components/icons";
import { Button, Eyebrow } from "../components/ui";
import { passCards } from "../data/passes";

export const Passes = () => (
  <section data-section="07" aria-labelledby="passes-title" className="section-y on-dark bg-ink text-white">
    <div className="wrap flex flex-col gap-10 lg:gap-16">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="flex flex-col gap-6">
          <Eyebrow>Lift passes</Eyebrow>
          <h2 id="passes-title" className="t-h2 max-w-175">Hakuba lift passes and ski packages for 2026/27</h2>
        </div>
        <p className="max-w-90 text-mist">Prices in yen, tax included. Kids under 6 ski free, and every pass includes night skiing on the Sakka face.</p>
      </div>
      <ul data-stagger className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {passCards.map((c) => (
          <li key={c.name} className={`flex flex-col gap-8 rounded-tile bg-panel p-6 sm:p-10 ${c.badge ? "outline -outline-offset-1 outline-shu" : ""}`}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="t-card">{c.name}</h3>
              {c.badge && <span className="rounded-chip bg-shu px-2.5 py-1.5 text-xs leading-none font-semibold tracking-[0.06em] whitespace-nowrap uppercase">{c.badge}</span>}
            </div>
            <p className="flex flex-col gap-2">
              <span className="t-price">{c.price}</span>
              <span className="text-mist">{c.unit}</span>
            </p>
            <ul className="flex flex-col gap-3.5 border-t border-ridge pt-8">
              {c.points.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <CheckIcon size={20} className="shrink-0 text-shu" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="flex grow items-end lg:min-h-25.5">
              <Button to={c.to} tone={c.badge ? "shu" : "lineLight"}>
                {c.cta}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
