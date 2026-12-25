import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { DateField } from "../components/DateField";
import { DemoResult, TextField } from "../components/Field";
import { GuestsField } from "../components/GuestsField";
import { CheckIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Stepper } from "../components/Stepper";
import { Button, Eyebrow, SampleNote, Tategaki, TextLink } from "../components/ui";
import type { Package } from "../data/packages";
import { roomBySlug, roomMeta, rooms } from "../data/rooms";
import { addDays, longDate, nightsBetween, shortDate } from "../lib/dates";
import { emailHint, isEmail, plural, yen } from "../lib/format";
import { fitsPackage, packageBySlug, quote } from "../lib/quote";
import { guestsLabel, seasonOf, stayProblem } from "../lib/stay";
import { useForm } from "../lib/useForm";
import { useStay } from "../lib/useStay";

const steps = ["Dates", "Room", "Extras", "Your details"];

export function Book() {
  const [params, setParams] = useSearchParams();
  const stay = useStay();
  const [step, setStep] = useState(0);
  const [slug, setSlug] = useState(rooms[0].slug);
  const [extras, setExtras] = useState({ passes: true, dinners: 1, shuttle: true });
  const [error, setError] = useState<string | null>(null);
  const [pack, setPack] = useState<Package>();
  const top = useRef<HTMLHeadingElement>(null);
  const { form, values, field, submit, done, reset } = useForm({ name: "", email: "", train: "" }, (v) => ({
    name: v.name.trim().length < 2 ? "Tell us your name" : "",
    email: isEmail(v.email) ? "" : emailHint,
  }));

  // Dates, room or package chosen on another page travel in the address.
  useEffect(() => {
    if (params.get("from")) stay.start({ from: params.get("from"), to: params.get("to"), adults: params.get("adults"), children: params.get("children") });
    const chosen = packageBySlug(params.get("package"));
    setPack(chosen);
    if (chosen) stay.start({ from: chosen.window[0], to: addDays(chosen.window[0], chosen.nights), adults: `${chosen.guests.adults}`, children: `${chosen.guests.children}` });
    const wanted = roomBySlug(chosen?.room ?? params.get("room") ?? undefined);
    if (wanted) setSlug(wanted.slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const room = roomBySlug(slug)!;
  const nights = nightsBetween(stay.from, stay.to);
  const people = stay.guests.adults + stay.guests.children;
  const winter = seasonOf(stay.from) === "winter";
  const maxDinners = Math.max(0, Math.min(nights, 7));
  const packed = pack && fitsPackage(pack, slug, stay.from, stay.to, stay.guests);
  const sum = packed
    ? { lines: [{ label: `${pack.name}, ${plural(nights, "night")}`, amount: pack.price }], total: pack.price }
    : quote(room, stay.from, stay.to, stay.guests, { ...extras, dinners: Math.min(extras.dinners, maxDinners) }, stay.today);

  const problemAt = (n: number) => {
    if (n === 0) return stayProblem(stay.from, stay.to, stay.today) ?? (people > 6 ? "Our largest room sleeps six. For more people, please ask our concierge." : null);
    if (n === 1 && room.guests < people) return `The ${room.name.toLowerCase()} sleeps ${room.guests}. Please choose a larger room.`;
    return null;
  };
  const go = (n: number) => {
    for (let i = 0; i < n; i++) {
      const problem = problemAt(i);
      if (problem) {
        setStep(i);
        setError(problem);
        return;
      }
    }
    setError(null);
    setStep(n);
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView({ block: "nearest" });
  };
  const again = () => {
    reset();
    setStep(0);
    setParams({}, { replace: true });
  };

  return (
    <div className="pt-28 pb-18 lg:pt-36 lg:pb-32">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <div className="flex items-end justify-between gap-6">
          <div className="flex flex-col gap-6">
            <Eyebrow>Book direct</Eyebrow>
            <h1 className="t-page">Plan your stay in Hakuba</h1>
          </div>
          <Tategaki className="border-l border-frost pl-6 text-[2.5rem] text-shu max-md:hidden">予約</Tategaki>
        </div>

        {done ? (
          <DemoResult title={`${shortDate(stay.from)} to ${shortDate(stay.to)}`} onReset={again} resetLabel="Plan another stay">
            <p className="text-lg text-ink">{`${values.name.trim()}, your ${room.name.toLowerCase()} for ${guestsLabel(stay.guests)} would be available. ${plural(nights, "night")} come to ${yen(sum.total)}.`}</p>
            {extras.shuttle && <p>{values.train.trim() ? `Our driver would wait for you at Nagano Station, East Exit: ${values.train.trim()}.` : "Our driver would wait at Nagano Station, East Exit. You can tell us your train later."}</p>}
            <p>In a real ryokan, you would now get a confirmation and nothing to pay until you arrive.</p>
          </DemoResult>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
            <div className="flex min-w-0 flex-col gap-8 rounded-tile bg-white p-5 sm:p-10">
              <ol className="grid grid-cols-4 gap-2 sm:gap-4">
                {steps.map((s, i) => (
                  <li key={s}>
                    <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => go(i)} className={`flex min-h-14 w-full flex-col items-start gap-1.5 border-t-2 pt-3 text-left transition-colors duration-300 ${i <= step ? "border-shu" : "border-frost text-slate"}`}>
                      <span className="t-index leading-none">{i + 1}</span>
                      <span className={`text-xs leading-tight font-semibold sm:text-sm ${i === step ? "" : "font-medium"}`}>{s}</span>
                    </button>
                  </li>
                ))}
              </ol>
              {pack && (
                <p className="border-l-2 border-shu pl-4">
                  <span className="font-semibold">{pack.name}.</span> {packed ? `${yen(pack.price)} for ${pack.unit}. ${pack.when}.` : `The package price is for ${pack.unit}. ${pack.when}. You have changed something, so we now count night by night.`}
                </p>
              )}
              <h2 ref={top} tabIndex={-1} className="t-h3 scroll-mt-28 outline-none">
                {["When, and how many?", "Which room?", "Anything else?", "Who is coming?"][step]}
              </h2>

              {step === 0 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <DateField label="Check in" value={stay.from} onChange={stay.setFrom} min={stay.today} other={stay.to} labelClass="text-slate" boxClass="border border-frost" />
                  <DateField label="Check out" value={stay.to} onChange={stay.setTo} min={addDays(stay.from, 1)} other={stay.from} labelClass="text-slate" boxClass="border border-frost" />
                  <div className="sm:col-span-2">
                    <GuestsField value={stay.guests} onChange={stay.setGuests} labelClass="text-slate" boxClass="border border-frost" />
                  </div>
                  <p className="t-small text-slate sm:col-span-2">Winter runs from 12 December to 6 April, the green season from 1 June to 31 October. In between, the house rests.</p>
                </div>
              )}

              {step === 1 && (
                <fieldset className="flex flex-col gap-3">
                  <legend className="sr-only">Room</legend>
                  {rooms.map((r) => {
                    const fits = r.guests >= people;
                    const price = quote(r, stay.from, stay.to, stay.guests, { passes: false, dinners: 0, shuttle: false }, null).total;
                    return (
                      <label key={r.slug} className={`relative grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-4 rounded-tile border p-3 transition-colors duration-300 has-checked:border-ink has-checked:bg-ice has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-shu sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:gap-6 sm:pr-6 ${fits ? "cursor-pointer border-frost hover:border-slate" : "border-frost opacity-55"}`}>
                        <input type="radio" name="room" value={r.slug} checked={slug === r.slug} disabled={!fits} onChange={() => { setSlug(r.slug); setError(null); }} className="absolute inset-0 cursor-pointer opacity-0" />
                        <span className="relative h-22 overflow-hidden rounded-chip bg-mist sm:h-26">
                          <Photo name={r.photo} alt="" sizes="180px" />
                        </span>
                        <span className="flex flex-col gap-1">
                          <span className="t-card">{r.name}</span>
                          <span className="t-small text-slate">{fits ? roomMeta(r) : `Sleeps ${r.guests}, too small for ${people}`}</span>
                          <span className="font-semibold sm:hidden">{yen(price)}</span>
                        </span>
                        <span className="flex flex-col items-end max-sm:hidden">
                          <span className="t-unit">{yen(price)}</span>
                          <span className="t-small text-slate">{plural(nights, "night")}</span>
                        </span>
                      </label>
                    );
                  })}
                </fieldset>
              )}

              {step === 2 && (
                <div className="flex flex-col">
                  {packed ? (
                    <ul className="flex flex-col gap-3 pb-6">
                      {pack.includes.map((x) => (
                        <li key={x} className="flex items-center gap-3 font-medium">
                          <CheckIcon className="shrink-0 text-shu" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <>
                      <Toggle on={extras.passes && winter} disabled={!winter} onChange={(passes) => setExtras({ ...extras, passes })} title="Lift passes" text={winter ? "Kazahana passes for the days between your nights. Children under 6 ski free, we take them off at the door." : "The lifts run for skiing from 12 December to 6 April."} />
                      <div className="border-t border-frost py-5">
                        <Stepper label="Kaiseki evenings" hint="Seven courses, ¥14,000 for each adult" value={Math.min(extras.dinners, maxDinners)} min={0} max={maxDinners} onChange={(dinners) => setExtras({ ...extras, dinners })} />
                      </div>
                    </>
                  )}
                  <Toggle on={extras.shuttle} onChange={(shuttle) => setExtras({ ...extras, shuttle })} title="Shuttle from Nagano Station" text="Free. Tell us your train on the next page and the driver waits for it." />
                </div>
              )}

              {step === 3 && (
                <form ref={form} id="details" noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
                  <TextField label="Your name" autoComplete="name" {...field("name")} />
                  <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
                  {extras.shuttle && (
                    <div className="sm:col-span-2">
                      <TextField label="Your train to Nagano (optional)" placeholder="For example Hakutaka 557, 11:02" {...field("train")} />
                    </div>
                  )}
                  <p className="t-small text-slate sm:col-span-2">This is a demo. We do not ask for a card, and nothing you type leaves your browser.</p>
                </form>
              )}

              <p role="alert" className="border-l-2 border-shu pl-4 font-medium text-shu-deep empty:hidden">{error}</p>
              <div className="flex flex-wrap items-center gap-3 border-t border-frost pt-6">
                {step < 3 ? (
                  <Button tone="shu" onClick={() => go(step + 1)}>{`Next: ${steps[step + 1].toLowerCase()}`}</Button>
                ) : (
                  <Button key="submit" type="submit" form="details" tone="shu">Check availability</Button>
                )}
                {step > 0 && (
                  <Button tone="line" arrow={false} onClick={() => go(step - 1)}>
                    Back
                  </Button>
                )}
              </div>
            </div>

            <aside aria-label="Your stay" className="on-dark flex flex-col gap-6 rounded-tile bg-ink p-6 text-white sm:p-8 lg:sticky lg:top-24">
              <h2 className="t-h3">Your stay</h2>
              <dl aria-live="polite">
                {[["Check in", longDate(stay.from)], ["Check out", longDate(stay.to)], ["Guests", guestsLabel(stay.guests)]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-t border-ridge py-3">
                    <dt className="text-mist">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
                {sum.lines.map((l) => (
                  <div key={l.label} className="flex justify-between gap-4 border-t border-ridge py-3">
                    <dt className="text-mist">{l.label}</dt>
                    <dd className="text-right font-medium whitespace-nowrap">{l.amount < 0 ? `-${yen(-l.amount)}` : yen(l.amount)}</dd>
                  </div>
                ))}
              </dl>
              <p className="flex items-end justify-between gap-4 border-t border-ridge pt-5">
                <span className="text-mist">Together</span>
                <span className="t-mid">{yen(sum.total)}</span>
              </p>
              <p className="t-small text-mist">Breakfast, onsen and consumption tax included. Accommodation tax would be paid at the house.</p>
            </aside>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-6">
          <SampleNote>Kazahana is a concept. Rooms and prices are samples, and no booking is made.</SampleNote>
          <TextLink to="/faq#booking">Changes and cancelling</TextLink>
        </div>
      </div>
    </div>
  );
}

function Toggle({ on, onChange, title, text, disabled = false }: { on: boolean; onChange: (v: boolean) => void; title: string; text: string; disabled?: boolean }) {
  return (
    <label className={`relative flex items-center justify-between gap-6 border-t border-frost py-5 ${disabled ? "opacity-60" : "cursor-pointer"} has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-shu`}>
      <input type="checkbox" checked={on} disabled={disabled} onChange={(e) => onChange(e.target.checked)} className="absolute inset-0 cursor-pointer opacity-0" />
      <span className="flex flex-col gap-1">
        <span className="font-semibold">{title}</span>
        <span className="t-small max-w-110 text-slate">{text}</span>
      </span>
      <span aria-hidden="true" className={`grid size-11 shrink-0 place-items-center rounded-chip border transition-colors duration-300 ${on ? "border-shu bg-shu text-white" : "border-ink/32"}`}>{on && <CheckIcon />}</span>
    </label>
  );
}
