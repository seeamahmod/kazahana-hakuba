import { useState } from "react";
import { Choices, DemoResult, SelectField, TextArea, TextField } from "../components/Field";
import { DateField } from "../components/DateField";
import { PageHead, SectionHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, SampleNote, Tategaki, TextLink } from "../components/ui";
import { advise, lessons, levelsAsked, wishes } from "../data/lessons";
import { longDate } from "../lib/dates";
import { emailHint, isEmail, yen } from "../lib/format";
import { useStay } from "../lib/useStay";
import { useForm } from "../lib/useForm";
import { seasonOf } from "../lib/stay";
import { Stepper } from "../components/Stepper";

const toForm = () => document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });

const rental: [string, string, string, string][] = [
  ["Skis or board, boots", "¥5,200", "¥3,400", "Cheaper from day three"],
  ["Powder skis or board", "¥7,400", "None", "Swap once a day, free"],
  ["Jacket and trousers", "¥3,800", "¥2,600", "Washed after every guest"],
  ["Helmet", "Free", "Free", "With any rental"],
  ["Beacon, shovel, probe", "¥3,000", "None", "Included on guided days"],
];

export function SkiSchool() {
  const [age, setAge] = useState(34);
  const [level, setLevel] = useState("green");
  const [wish, setWish] = useState("learn");
  const { today, from: day, setFrom: setDay } = useStay();
  const { form, values, setValues, field, submit, done, reset } = useForm({ lesson: "group", name: "", email: "", people: "1", note: "" }, (v) => ({
    name: v.name.trim().length < 2 ? "Tell us who is coming" : "",
    email: isEmail(v.email) ? "" : emailHint,
  }));
  const tip = advise(age, level, wish);
  const best = lessons.find((l) => l.id === tip.id)!;
  const chosen = lessons.find((l) => l.id === values.lesson)!;
  const closed = seasonOf(day) !== "winter";

  const ask = (id: string) => {
    setValues((v) => ({ ...v, lesson: id }));
    toForm();
  };

  return (
    <>
      <PageHead eyebrow="Ski school" kanji="教" title="Ski lessons and guides in English" intro="Twenty two teachers, certified by SAJ or CSIA, all of them at home in English and Japanese. Children start at 4. There is no upper limit, and our oldest pupil is 81.">
        <Button to="/ski-school#lessons" tone="shu">See all lessons</Button>
      </PageHead>

      <section aria-labelledby="finder" className="wrap">
        <div className="grid overflow-hidden rounded-tile lg:grid-cols-[minmax(0,1fr)_30.5rem]">
          <div className="on-dark flex flex-col gap-8 bg-ink p-6 text-white sm:p-10 lg:p-14">
            <h2 id="finder" className="t-h3">Which lesson fits?</h2>
            <Stepper dark label="Age" value={age} min={2} max={90} onChange={setAge} />
            <Choices dark legend="Today I can" name="level" value={level} onChange={setLevel} options={levelsAsked} />
            <Choices dark legend="I would like to" name="wish" value={wish} onChange={setWish} options={wishes} />
            <div aria-live="polite" className="flex flex-col items-start gap-4 border-t border-ridge pt-8">
              <p className="t-tiny text-mist">Our advice</p>
              <p className="t-h3">{best.name}</p>
              <p className="max-w-130 text-mist">{tip.why}</p>
              <Button tone="shu" onClick={() => ask(best.id)}>{`Ask for this, ${yen(best.price)}`}</Button>
            </div>
          </div>
          <div className="relative min-h-90 bg-mist">
            <Photo priority name="kids-ski" alt="Three children in bright ski clothes looking out over the mountains" sizes="(width >= 1024px) 488px, 100vw" className="object-[50%_62%]" />
          </div>
        </div>
      </section>

      <section id="lessons" aria-labelledby="lessons-title" className="section-y">
        <div className="wrap">
          <SectionHead id="lessons-title" eyebrow="Lessons" title="Five ways to learn">
            <p>Lift passes and rental are extra, except where we say so. Beginners need no pass on the free carpets.</p>
          </SectionHead>
          <ul>
            {lessons.map((l) => (
              <li key={l.id} className="grid gap-x-8 gap-y-4 border-t border-ink/20 py-7 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1.4fr)_12rem_auto] lg:items-center">
                <span lang="ja" aria-hidden="true" className="font-mincho text-[2.5rem] leading-none text-shu max-md:hidden">{l.kanji}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="t-title">{l.name}</h3>
                  <p className="t-small text-slate">{l.time} · {l.ages}, {l.group.toLowerCase()}</p>
                </div>
                <p className="text-slate">{l.text}</p>
                <p className="flex flex-col md:col-start-2 lg:col-start-auto">
                  <span className="t-mid">{yen(l.price)}</span>
                  <span className="t-small text-slate">{l.unit}</span>
                </p>
                <Button tone="line" arrow={false} onClick={() => ask(l.id)} className="justify-self-start">
                  Request<span className="sr-only"> {l.name}</span>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="request" aria-labelledby="request-title" className="section-y bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_40.5rem] lg:gap-24">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>Request</Eyebrow>
            <h2 id="request-title" className="t-h2">Tell us about your day</h2>
            <p className="max-w-110 text-slate">We match you with a teacher by language, level and temper. If the weather closes the lifts, the lesson moves or your money comes back.</p>
            <TextLink to="/journal/before-you-leave-the-ropes">Read this before a backcountry day</TextLink>
          </div>
          {done ? (
            <DemoResult title={`${chosen.name}, ${longDate(day)}`} onReset={reset} resetLabel="Plan another lesson">
              <p>{`Thank you, ${values.name.trim()}. For ${values.people === "1" ? "one person" : `${values.people} people`} this would be ${yen(chosen.price * (chosen.unit.startsWith("per person") || chosen.unit.startsWith("per child") ? +values.people : 1))}, and we would meet at ${chosen.time.slice(0, 5)} by the Sakka Chair.`}</p>
              <p>In a real ski school, a teacher would now answer you by email.</p>
            </DemoResult>
          ) : (
            <form ref={form} noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <SelectField label="Lesson" {...field("lesson")} options={lessons.map((l) => ({ value: l.id, label: l.name }))} hint={`${yen(chosen.price)} ${chosen.unit}. ${chosen.time}.`} />
              </div>
              <div className="flex flex-col gap-2">
                <DateField label="Day" value={day} onChange={setDay} min={today} labelClass="text-slate" boxClass="border border-frost" />
                {closed && <p role="alert" className="t-small font-medium text-shu-deep">Lifts run from 12 December to 6 April. Please choose a day in that time.</p>}
              </div>
              <SelectField label="People" {...field("people")} options={["1", "2", "3", "4", "5", "6"].map((n) => ({ value: n, label: n }))} />
              <TextField label="Your name" autoComplete="name" {...field("name")} />
              <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
              <div className="sm:col-span-2">
                <TextArea label="Anything we should know (optional)" placeholder="Ages of the children, last time on skis, languages" {...field("note")} />
              </div>
              <Button type="submit" tone="shu" disabled={closed} className="justify-self-start disabled:opacity-40">
                Request the lesson
              </Button>
            </form>
          )}
        </div>
      </section>

      <section id="rental" aria-labelledby="rental-title" className="section-y">
        <div className="wrap grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
          <div className="flex flex-col gap-6">
            <Eyebrow>Rental</Eyebrow>
            <h2 id="rental-title" className="t-h2">Gear by the ski door</h2>
            <p className="text-slate">Open from 07:30. Tell us height, weight and shoe size when you book, and your boots will be warm.</p>
            <Tategaki className="self-start text-[2rem] text-shu max-lg:hidden">道具</Tategaki>
          </div>
          <div className="flex flex-col gap-8">
            <table className="w-full text-left">
              <thead className="t-tiny text-slate">
                <tr>
                  <th scope="col" className="pb-3">Per day</th>
                  <th scope="col" className="pb-3">Adult</th>
                  <th scope="col" className="pb-3">Child</th>
                  <th scope="col" className="pb-3 max-sm:hidden">Good to know</th>
                </tr>
              </thead>
              <tbody>
                {rental.map(([what, adult, child, note]) => (
                  <tr key={what} className="border-t border-ink/20">
                    <th scope="row" className="py-4 pr-4 font-semibold">{what}</th>
                    <td className="t-index py-4 pr-4">{adult}</td>
                    <td className="t-index py-4 pr-4">{child}</td>
                    <td className="t-small py-4 text-slate max-sm:hidden">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <SampleNote>Teachers, lessons and prices are invented for this concept.</SampleNote>
          </div>
        </div>
      </section>
    </>
  );
}
