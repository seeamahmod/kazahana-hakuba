import { useParams } from "react-router-dom";
import { CheckIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { PlanDrawing } from "../components/PlanDrawing";
import { useRoomRows } from "../components/RoomRows";
import { Button, Eyebrow, SampleNote, TextLink } from "../components/ui";
import { roomBySlug, type Room } from "../data/rooms";
import { yen } from "../lib/format";
import { NotFound } from "./NotFound";

export function RoomPage() {
  const room = roomBySlug(useParams().slug);
  return room ? <Details key={room.slug} room={room} /> : <NotFound />;
}

function Details({ room }: { room: Room }) {
  const { rows, arrows } = useRoomRows(room.slug);

  return (
    <>
      <header className="pt-24 lg:pt-28">
        <div className="wrap grid gap-4 md:gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div data-settle className="relative h-90 overflow-hidden rounded-tile bg-mist md:h-130 lg:h-165">
            <Photo priority name={room.photo} alt={room.photoAlt} sizes="(width >= 1366px) 1030px, (width >= 1024px) 70vw, 112vw" />
          </div>
          <div className="on-dark flex flex-col justify-between gap-10 rounded-tile bg-ink p-6 text-white sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <TextLink to="/ryokan" className="text-mist">All rooms</TextLink>
              <span lang="ja" aria-hidden="true" className="font-mincho text-[5rem] leading-none text-[#dd5f48]">{room.kanji}</span>
            </div>
            <div className="flex flex-col gap-6">
              <h1 className="font-display text-[3rem] leading-[0.95] font-semibold uppercase lg:text-[3.5rem]">{room.name}</h1>
              <dl className="grid grid-cols-3 border-y border-ridge py-5">
                {[[room.size, "m²"], [room.guests, room.guests === 1 ? "guest" : "guests"], [room.count, room.count === 1 ? "room" : "rooms"]].map(([n, u]) => (
                  <div key={u} className="flex flex-col-reverse gap-1">
                    <dt className="t-small text-mist">{u}</dt>
                    <dd className="t-mid">{n}</dd>
                  </div>
                ))}
              </dl>
              <p className="flex items-baseline justify-between gap-4">
                <span className="text-mist">from</span>
                <span className="text-xl font-semibold">{yen(room.rate)} / night</span>
              </p>
              <Button to={`/book?room=${room.slug}`} tone="shu">Book this room</Button>
            </div>
          </div>
        </div>
      </header>

      <section aria-label="About the room" className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-24">
          <div className="flex flex-col gap-8">
            <p className="t-lead max-w-200">{room.intro}</p>
            <div className="grid gap-6 text-slate sm:grid-cols-2 sm:gap-10">
              {room.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ul className="flex flex-col self-start border-b border-ink/20">
            {room.inside.map((i) => (
              <li key={i} className="flex items-center gap-3 border-t border-ink/20 py-3.5 font-medium">
                <CheckIcon className="shrink-0 text-shu" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="plan" className="section-y bg-white">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
          <div className="flex flex-col gap-6">
            <Eyebrow>Floor plan</Eyebrow>
            <h2 id="plan" className="t-h2">Measured in mats</h2>
            <p className="text-slate">Japanese rooms are counted in tatami. One mat is a little under one metre by two. The red line is the window with the view.</p>
            <dl>
              {room.facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-t border-frost py-2.5">
                  <dt className="text-slate">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal>
            <PlanDrawing room={room} />
          </div>
        </div>
      </section>

      <section aria-label="More pictures" className="section-y">
        <div className="wrap grid items-end gap-10 md:grid-cols-12 md:gap-6">
          {room.gallery.map((g, i) => (
            <figure key={g.name} data-reveal className={`flex flex-col gap-4 ${i === 0 ? "md:col-span-7" : "md:col-span-4 md:col-start-9"}`}>
              <div className={`relative overflow-hidden rounded-tile bg-mist ${i === 0 ? "aspect-4/3" : "aspect-3/4"}`}>
                <Photo name={g.name} alt={g.alt} sizes={i === 0 ? "(width >= 1366px) 760px, (width >= 768px) 58vw, 100vw" : "(width >= 768px) 34vw, 100vw"} />
              </div>
              <figcaption className="text-slate">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section aria-labelledby="rates" className="section-y bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col gap-6">
            <Eyebrow>Rates</Eyebrow>
            <h2 id="rates" className="t-h2">Per night, for the room</h2>
            <dl className="border-b border-frost">
              {[["12 December to 6 April", room.rate], ["Peak nights", room.peak], ["1 June to 31 October", room.summer]].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 border-t border-frost py-4">
                  <dt>{k}</dt>
                  <dd className="t-unit">{yen(+v)}</dd>
                </div>
              ))}
            </dl>
            <p className="font-medium">{room.think}</p>
            <SampleNote>Sample prices for a concept. Peak nights are 26 December to 5 January and Fridays and Saturdays in February.</SampleNote>
          </div>
          <div className="flex min-w-0 flex-col gap-6">
            <Eyebrow>Or look at</Eyebrow>
            <div className="flex items-end justify-between gap-4">
              <h2 className="t-h2">The other seven</h2>
              {arrows}
            </div>
            {rows}
          </div>
        </div>
      </section>
    </>
  );
}
