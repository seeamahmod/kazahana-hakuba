import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { DemoResult, SelectField, TextArea, TextField } from "../components/Field";
import { InstagramIcon, XIcon, YoutubeIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, SampleNote, Tategaki, TextLink } from "../components/ui";
import { address } from "../data/nav";
import { emailHint, isEmail } from "../lib/format";
import { useForm } from "../lib/useForm";

const topics = [
  { value: "stay", label: "My stay" },
  { value: "travel", label: "Getting to Hakuba" },
  { value: "table", label: "A table for dinner" },
  { value: "lesson", label: "Lessons and guides" },
  { value: "other", label: "Something else" },
];

const channels = [
  { Icon: InstagramIcon, name: "Instagram", text: "One picture each morning at 07:40, before the first chair." },
  { Icon: YoutubeIcon, name: "YouTube", text: "Four minutes of falling snow. No music, no talking." },
  { Icon: XIcon, name: "X", text: "Lift status and wind holds, in two languages." },
];

export function Contact() {
  const [params] = useSearchParams();
  const { form, values, setValues, field, submit, done, reset } = useForm({ topic: "stay", language: "English", name: "", email: "", message: "" }, (v) => ({
    name: v.name.trim().length < 2 ? "Tell us your name" : "",
    email: isEmail(v.email) ? "" : emailHint,
    message: v.message.trim().length < 10 ? "A sentence or two helps us to answer well" : "",
  }));

  useEffect(() => {
    const topic = params.get("topic");
    if (topics.some((t) => t.value === topic)) setValues((v) => ({ ...v, topic: topic! }));
  }, [params, setValues]);

  return (
    <>
      <section className="pt-28 pb-18 lg:pt-41 lg:pb-32">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_40.5rem] lg:gap-24">
          <div className="flex flex-col gap-8">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="t-page">Ask our concierge</h1>
            <p className="t-intro max-w-110 text-slate">Aya and Tom answer within one day, in English or Japanese. They know which train has space for skis.</p>
            <dl className="border-b border-ink/20">
              {[
                ["Address", address],
                ["Front desk", "07:00 to 22:00, every day of the season"],
                ["Check in", "From 15:00, luggage from 08:00"],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-x-6 gap-y-1 border-t border-ink/20 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                  <dt className="text-slate">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <TextLink to="/getting-to-hakuba" className="self-start">How to get here</TextLink>
          </div>
          {done ? (
            <DemoResult title={`Thank you, ${values.name.trim().split(" ")[0]}`} onReset={reset} resetLabel="Write another message">
              <p>{`Your question about “${topics.find((t) => t.value === values.topic)!.label.toLowerCase()}” is complete. In a real ryokan, Aya or Tom would now answer in ${values.language}.`}</p>
            </DemoResult>
          ) : (
            <form ref={form} noValidate onSubmit={submit} className="grid content-start gap-5 rounded-tile bg-white p-5 sm:grid-cols-2 sm:p-10">
              <h2 className="t-h3 pb-2 sm:col-span-2">Your question</h2>
              <SelectField label="It is about" {...field("topic")} options={topics} />
              <SelectField label="Answer in" {...field("language")} options={["English", "日本語"].map((l) => ({ value: l, label: l }))} />
              <TextField label="Your name" autoComplete="name" {...field("name")} />
              <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
              <div className="sm:col-span-2">
                <TextArea label="Message" {...field("message")} />
              </div>
              <Button type="submit" tone="shu" className="justify-self-start">Send the question</Button>
              <p className="t-small self-center text-slate">Demo form, nothing leaves your browser.</p>
            </form>
          )}
        </div>
      </section>

      <section id="follow" aria-labelledby="follow-title" className="grid bg-white lg:grid-cols-2">
        <div className="relative min-h-80 overflow-hidden bg-mist lg:min-h-150">
          <Photo name="frost-road" alt="Snow covered road between frosted trees" sizes="(width >= 1024px) 50vw, 100vw" />
        </div>
        <div className="flex flex-col gap-8 px-5 py-18 md:px-8 lg:max-w-165 lg:px-16 lg:py-28">
          <div className="flex items-start justify-between gap-6">
            <div className="flex flex-col gap-6">
              <Eyebrow>Follow</Eyebrow>
              <h2 id="follow-title" className="t-h2">See the snow before you do</h2>
            </div>
            <Tategaki className="text-[2.5rem] text-shu">雪見</Tategaki>
          </div>
          <ul className="border-b border-frost">
            {channels.map(({ Icon, name, text }) => (
              <li key={name} className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-5 border-t border-frost py-5">
                <span className="grid size-11 place-items-center rounded-chip bg-ice"><Icon size={18} /></span>
                <p>
                  <span className="font-semibold">{name}. </span>
                  <span className="text-slate">{text}</span>
                </p>
              </li>
            ))}
          </ul>
          <SampleNote>Kazahana is a concept, so these channels do not exist and there is nobody at the desk.</SampleNote>
        </div>
      </section>
    </>
  );
}
