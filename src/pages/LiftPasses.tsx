import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { DemoResult } from "../components/Field";
import { CheckIcon } from "../components/icons";
import { PageHead, SectionHead } from "../components/PageHead";
import { Stepper } from "../components/Stepper";
import { Button, Eyebrow, SampleNote, TextLink } from "../components/ui";
import { maxDays, passCards, passRules, passTotal, resortPass, valleyPass, type Party, type PassType } from "../data/passes";
import { plural, yen } from "../lib/format";

const types: { id: PassType; name: string; line: string; points: string[] }[] = [
  { id: "resort", name: "Kazahana pass", line: "Our 14 lifts and 36 runs", points: passCards[0].points },
  { id: "valley", name: "Valley pass", line: "Any 5 of 7 days, all over the valley", points: passCards[1].points },
];

const who = (p: Party) => [plural(p.adults, "adult"), p.children && plural(p.children, "child", "children"), p.small && `${p.small} under 6`].filter(Boolean).join(", ");

export function LiftPasses() {
  const [params] = useSearchParams();
  const [type, setType] = useState<PassType>("resort");
  const [party, setParty] = useState<Party>({ days: 3, adults: 2, children: 1, small: 0 });
  const [done, setDone] = useState(false);

  // The home page cards link here with a pass already chosen.
  useEffect(() => {
    if (params.get("pass") === "valley") {
      setType("valley");
      setParty((p) => ({ ...p, days: 5 }));
    }
    if (params.get("pass") === "resort") {
      setType("resort");
      setParty((p) => ({ ...p, days: 1 }));
    }
  }, [params]);

  const totals = { resort: passTotal("resort", party), valley: passTotal("valley", party) };
  const sum = totals[type];
  const gap = totals.valley.total - totals.resort.total;
  const set = (key: keyof Party) => (n: number) => {
    setParty((p) => ({ ...p, [key]: n }));
    setDone(false);
  };

  return (
    <>
      <PageHead eyebrow="Lift passes" kanji="券" title="Hakuba lift passes, worked out for you" intro="Tell us who is coming and for how long. You see both passes next to each other, and we tell you honestly when the cheaper one is enough." />

      <section id="calculator" aria-label="Lift pass calculator" className="wrap pb-18 lg:pb-32">
        <div className="grid gap-4 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-6">
          <div className="flex flex-col gap-5 rounded-tile bg-white p-6 sm:p-8">
            <h2 className="t-h3 pb-2">Who and how long</h2>
            <Stepper label="Days on snow" hint="In a row, or within a week" value={party.days} min={1} max={maxDays} onChange={set("days")} />
            <Stepper label="Adults" hint="From 13" value={party.adults} min={1} max={8} onChange={set("adults")} />
            <Stepper label="Children" hint="6 to 12" value={party.children} min={0} max={8} onChange={set("children")} />
            <Stepper label="Under 6" hint="Ski free with an adult" value={party.small} min={0} max={6} onChange={set("small")} />
          </div>
          <div className="on-dark flex flex-col rounded-tile bg-ink text-white">
            <fieldset className="grid gap-px bg-ridge max-lg:rounded-t-tile sm:grid-cols-2">
              <legend className="sr-only">Choose a pass</legend>
              {types.map((t) => {
                const on = type === t.id;
                return (
                  <label key={t.id} className={`relative flex cursor-pointer flex-col gap-5 p-6 transition-colors duration-300 first-of-type:rounded-tl-tile sm:p-8 ${on ? "bg-panel" : "bg-ink hover:bg-panel/60"} has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-white`}>
                    <input type="radio" name="pass" value={t.id} checked={on} onChange={() => { setType(t.id); setDone(false); }} className="absolute inset-0 cursor-pointer opacity-0" />
                    <span className="flex items-center justify-between gap-3">
                      <span className="t-card">{t.name}</span>
                      <span aria-hidden="true" className={`grid size-6 place-items-center rounded-chip border ${on ? "border-shu bg-shu" : "border-white/32"}`}>{on && <CheckIcon size={14} />}</span>
                    </span>
                    <span className="t-price max-sm:text-[3.5rem]">{yen(totals[t.id].total)}</span>
                    <span className="text-mist">{t.line}</span>
                  </label>
                );
              })}
            </fieldset>
            <div className="flex grow flex-col justify-between gap-8 p-6 sm:p-8">
              <div aria-live="polite" className="grid gap-8 sm:grid-cols-2">
                <dl className="flex flex-col">
                  {[
                    [`${plural(party.adults, "adult")} at ${yen(sum.adult)}`, party.adults * sum.adult],
                    ...(party.children ? [[`${plural(party.children, "child", "children")} at ${yen(sum.child)}`, party.children * sum.child]] : []),
                    ...(party.small ? [[`${party.small} under 6`, 0]] : []),
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-ridge py-3 first:pt-0">
                      <dt className="text-mist">{k}</dt>
                      <dd className="font-semibold">{v ? yen(+v) : "Free"}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-col gap-3">
                  <p className="font-semibold">
                    {gap > 0 ? `The Kazahana pass saves you ${yen(gap)}.` : `The valley pass costs ${yen(-gap)} less.`}
                  </p>
                  <p className="text-mist">
                    {party.days < valleyPass.days
                      ? `The valley pass is made for 5 days. For ${plural(party.days, "day")} it only makes sense if you want to ski somewhere else every morning.`
                      : party.days === valleyPass.days
                        ? "For five days the two are close. If you want to see the other resorts, take the valley pass."
                        : `The valley pass covers 5 days. We added ${plural(party.days - valleyPass.days, "single day", "single days")} at Kazahana.`}
                  </p>
                </div>
              </div>
              {done ? (
                <div className="on-light text-ink">
                  <DemoResult title={`${yen(sum.total)} for ${party.days} ${party.days === 1 ? "day" : "days"}`} onReset={() => setDone(false)} resetLabel="Change something">
                    <p>{`${types.find((t) => t.id === type)!.name} for ${who(party)}. In a real resort you would pay now and collect the cards at the ski door.`}</p>
                  </DemoResult>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Button tone="shu" onClick={() => setDone(true)}>{type === "valley" ? "Buy the valley pass" : "Buy this pass"}</Button>
                  <p className="t-small text-mist">Tax and night skiing included. This is a demo, you cannot pay here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="prices" className="section-y bg-white">
        <div className="wrap">
          <SectionHead id="prices" eyebrow="Season 2026/27" title="Every price">
            <p>From 12 December to 6 April. The more days, the less each one costs.</p>
          </SectionHead>
          <div className="no-bar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" tabIndex={0} role="group" aria-label="Price table">
            <table className="w-full min-w-170 text-left">
              <thead>
                <tr className="t-index text-slate">
                  <td />
                  {resortPass.adult.map((_, i) => (
                    <th key={i} scope="col" className="pb-4 pl-2 text-right font-medium">
                      {i + 1} {i ? "days" : "day"}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[["Adult", resortPass.adult], ["Child, 6 to 12", resortPass.child]].map(([k, row]) => (
                  <tr key={k as string} className="border-t border-frost">
                    <th scope="row" className="py-5 pr-4 font-semibold">{k as string}</th>
                    {(row as number[]).map((v, i) => (
                      <td key={i} className="t-unit py-5 pl-2 text-right text-[1.625rem] max-lg:text-2xl">{yen(v)}</td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-frost">
                  <th scope="row" className="py-5 pr-4 font-semibold">Adult, per day</th>
                  {resortPass.adult.map((v, i) => (
                    <td key={i} className="py-5 text-right text-slate tabular-nums">{yen(v / (i + 1))}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="border-t border-frost pt-6 text-slate">Valley pass, any 5 of 7 days: {yen(valleyPass.adult)} for adults, {yen(valleyPass.child)} for children.</p>
        </div>
      </section>

      <section aria-labelledby="rules" className="section-y">
        <div className="wrap grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>Small print, large type</Eyebrow>
            <h2 id="rules" className="t-h2">How passes work</h2>
            <TextLink to="/packages">Passes with a room</TextLink>
          </div>
          <div className="flex flex-col gap-8">
            <dl className="border-b border-ink/20">
              {passRules.map(([k, v]) => (
                <div key={k} className="grid gap-x-8 gap-y-1 border-t border-ink/20 py-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
                  <dt className="t-card">{k}</dt>
                  <dd className="text-slate">{v}</dd>
                </div>
              ))}
            </dl>
            <SampleNote>
              Invented passes and prices. Hakuba Valley has a real shared lift ticket for ten resorts, with its own prices and rules. You find it on{" "}
              <a href="https://www.hakubavalley.com/en/ticket_en" target="_blank" rel="noopener noreferrer" className="link-inline font-medium">
                hakubavalley.com
              </a>
              .
            </SampleNote>
          </div>
        </div>
      </section>
    </>
  );
}
