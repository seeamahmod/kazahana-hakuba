import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CloseIcon } from "../components/icons";
import { LevelMark } from "../components/LevelMark";
import { SampleNote, Eyebrow, Tategaki, TextLink } from "../components/ui";
import { TrailMap } from "../components/TrailMap";
import { faces, levelCount, levels, LONG, runs, type FaceId, type Level } from "../data/mountain";

const chip = "flex min-h-11 items-center gap-2 rounded-chip border px-4 font-medium transition-colors duration-300";
const chipOn = "border-ink bg-ink text-white";
const chipOff = "border-ink/20 bg-white hover:border-ink";

export function TrailMapPage() {
  const [params, setParams] = useSearchParams();
  const [level, setLevel] = useState<Level[]>([]);
  const [face, setFace] = useState<FaceId | null>(null);
  const [night, setNight] = useState(false);
  const [natural, setNatural] = useState(false);
  const [long, setLong] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const list = useRef<HTMLUListElement>(null);

  // Links such as /trail-map?face=kita arrive here after the built page is live.
  useEffect(() => {
    const f = faces.find((x) => x.id === params.get("face"));
    setFace(f?.id ?? null);
    const l = levels.find((x) => x.id === params.get("level"));
    setLevel(l ? [l.id] : []);
    setNight(params.get("night") === "1");
    setNatural(params.get("snow") === "natural");
    setLong(params.get("long") === "1");
  }, [params]);

  const shown = runs.filter((r) => (!level.length || level.includes(r.level)) && (!face || r.face === face) && (!night || r.night) && (!natural || !r.groomed) && (!long || r.length >= LONG));
  const picked = runs.find((r) => r.no === active);
  const filtered = level.length > 0 || face !== null || night || natural || long;

  useEffect(() => {
    if (active && !shown.some((r) => r.no === active)) setActive(null);
  }, [active, shown]);

  const pick = (no: number) => {
    setActive((a) => (a === no ? null : no));
    // Bring the row into view inside the list only, never move the page.
    const row = list.current?.querySelector<HTMLElement>(`[data-no="${no}"]`);
    if (row && list.current) list.current.scrollTop = row.offsetTop - list.current.clientHeight / 2;
  };
  const clear = () => {
    setLevel([]);
    setFace(null);
    setNight(false);
    setNatural(false);
    setLong(false);
    if (params.size) setParams({}, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <header className="pt-28 pb-8 lg:pt-36">
        <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow>Trail map</Eyebrow>
            <h1 className="t-page">Trail map: 36 runs</h1>
          </div>
          <p className="t-intro max-w-110 text-slate">Pick a number on the map or a name in the list. Dotted lines are lifts, and yellow dots mark the four runs that stay lit until 21:00.</p>
        </div>
      </header>

      <section aria-label="Filter the runs" className="wrap pb-5">
        <div className="flex flex-wrap items-center gap-2">
          {levels.map((l) => {
            const on = level.includes(l.id);
            return (
              <button key={l.id} type="button" aria-pressed={on} onClick={() => setLevel(on ? level.filter((x) => x !== l.id) : [...level, l.id])} className={`${chip} ${on ? chipOn : chipOff}`}>
                <LevelMark level={l.id} className="outline outline-white/60" />
                {l.label}
                <span className={`t-small ${on ? "text-mist" : "text-slate"}`}>{levelCount(l.id)}</span>
              </button>
            );
          })}
          <span aria-hidden="true" className="mx-2 h-8 w-px bg-frost max-lg:hidden" />
          {faces.map((f) => (
            <button key={f.id} type="button" aria-pressed={face === f.id} onClick={() => setFace(face === f.id ? null : f.id)} className={`${chip} ${face === f.id ? chipOn : chipOff}`}>
              {f.name}
            </button>
          ))}
          {[
            { label: "Night", on: night, set: setNight },
            { label: "Natural snow", on: natural, set: setNatural },
            { label: "2 km and more", on: long, set: setLong },
          ].map((f) => (
            <button key={f.label} type="button" aria-pressed={f.on} onClick={() => f.set(!f.on)} className={`${chip} ${f.on ? chipOn : chipOff}`}>
              {f.label}
            </button>
          ))}
          {filtered && (
            <button type="button" onClick={clear} className="flex min-h-11 items-center gap-1.5 px-2 font-medium text-shu-deep">
              <CloseIcon size={16} />
              Clear
            </button>
          )}
        </div>
        <p role="status" className="t-small pt-4 text-slate">
          {shown.length ? `${shown.length} of 36 runs` : "No run fits all of these. Take one filter away."}
        </p>
      </section>

      <section aria-label="Map and list of runs" className="wrap pb-18 lg:pb-32">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="flex min-w-0 flex-col gap-4">
            <p className="t-small text-slate md:hidden">Swipe the map sideways. The list below shows the same runs.</p>
            <div className="no-bar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
              <TrailMap shown={shown} active={active} onPick={pick} />
            </div>
            <div aria-live="polite" className="on-dark grid min-h-36 items-center gap-x-8 gap-y-4 rounded-tile bg-ink p-6 text-white sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:p-8">
              {picked ? (
                <>
                  <span className="t-stat min-w-16">{picked.no}</span>
                  <div className="flex flex-col gap-1">
                    <p className="t-title flex items-center gap-3">
                      {picked.name}
                      <LevelMark level={picked.level} className="outline outline-white/60" />
                    </p>
                    <p className="text-mist">“{picked.meaning}” · {faces.find((f) => f.id === picked.face)!.name}</p>
                  </div>
                  <dl className="flex gap-8">
                    <div className="flex flex-col-reverse">
                      <dt className="t-small text-mist">Length</dt>
                      <dd className="t-unit">{picked.length.toLocaleString("en-US")} m</dd>
                    </div>
                    <div className="flex flex-col-reverse">
                      <dt className="t-small text-mist">Snow</dt>
                      <dd className="t-unit">{picked.groomed ? "Groomed" : "Natural"}</dd>
                    </div>
                  </dl>
                </>
              ) : (
                <p className="text-mist sm:col-span-3">Choose a run to see what its name means, how long it is and whether the groomer was there.</p>
              )}
            </div>
          </div>

          <div className="lg:relative lg:h-full lg:min-h-150">
            <ul ref={list} data-lenis-prevent aria-label="Runs" className="border-b border-frost bg-white lg:absolute lg:inset-0 lg:overflow-y-auto lg:rounded-tile lg:border">
              {faces.map((f) => {
                const own = shown.filter((r) => r.face === f.id);
                if (!own.length) return null;
                return (
                  <li key={f.id}>
                    <h2 className="t-meta sticky top-0 z-10 flex items-center justify-between bg-ice px-5 py-3 text-slate">
                      {f.name}
                      <span lang="ja" className="font-mincho text-base text-shu">{f.kanji}</span>
                    </h2>
                    <ul>
                      {own.map((r) => (
                        <li key={r.no} data-no={r.no}>
                          <button type="button" aria-pressed={r.no === active} onClick={() => setActive(r.no === active ? null : r.no)} className={`flex min-h-12 w-full items-center gap-4 border-t border-frost px-5 text-left transition-colors duration-200 ${r.no === active ? "bg-ink text-white" : "hover:bg-ice"}`}>
                            <span className="t-index w-7 tabular-nums">{r.no}</span>
                            <LevelMark level={r.level} className={r.no === active ? "outline outline-white/60" : ""} />
                            <span className="grow font-medium">
                              {r.name}
                              <span className="sr-only">, {r.level}</span>
                            </span>
                            <span className={`t-small tabular-nums ${r.no === active ? "text-mist" : "text-slate"}`}>{r.length.toLocaleString("en-US")} m</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="pt-8">
          <SampleNote>Drawn for a concept resort and not to scale. It is no map of a real ski area, so please do not take it up a real mountain.</SampleNote>
        </div>
      </section>

      <section aria-labelledby="plan-day" className="section-y bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-24">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>Good days</Eyebrow>
            <h2 id="plan-day" className="t-h2">Three ways round</h2>
            <TextLink to="/ski-school">Go with a guide</TextLink>
          </div>
          <ol className="flex flex-col">
            {[
              ["初", "First day back", "Hina, Komichi, Yukimi, then lunch", "Stay on the Sakka face. By noon your legs remember, and the soba counter is at the end of Tsubaki."],
              ["嵐", "Storm day", "Shirakaba, Hayashi, Mori, Fukuro", "Ride the hooded Kokusai Quad and stay between the birches. You will not see the summit, and you will not miss it."],
              ["晴", "Blue sky day", "Raicho, Zekkei, Hakugin, Kazahana", "First gondola to the Kita face, then work your way along the ridge. Be back on Nagare by 15:30."],
            ].map(([k, name, route, text]) => (
              <li key={name} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-6 gap-y-3 border-t border-frost py-7 lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)]">
                <Tategaki className="row-span-2 text-[2rem] text-shu">{k}</Tategaki>
                <div className="flex flex-col gap-2">
                  <h3 className="t-title">{name}</h3>
                  <p className="font-medium text-slate">{route}</p>
                </div>
                <p className="col-start-2 text-slate lg:col-start-3">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
