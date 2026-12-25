import { useId, useState } from "react";
import { season } from "../data/snow";

const W = 1200;
const L = 52;
const step = (W - L) / season.length;
const x = (i: number) => L + step * i + step / 2;

const top = { y: 16, h: 220, max: 400 };
const low = { y: 290, h: 130, max: 120 };
const yDepth = (v: number) => top.y + top.h - (v / top.max) * top.h;
const ySnow = (v: number) => low.y + low.h - (v / low.max) * low.h;
const line = season.map((w, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${yDepth(w.depth).toFixed(1)}`).join("");

const Grid = ({ values, at, unit }: { values: number[]; at: (v: number) => number; unit?: string }) => (
  <>
    {values.map((v) => (
      <g key={v}>
        <path d={`M${L} ${at(v)}H${W}`} stroke="var(--color-frost)" />
        <text x={L - 10} y={at(v) + 5} textAnchor="end" fontSize="15" fill="var(--color-slate)">
          {v}
          {unit}
        </text>
      </g>
    ))}
  </>
);

/** Two stacked panels on one time axis: depth on top, weekly snowfall below. */
export function SeasonChart() {
  const id = useId();
  const [on, setOn] = useState(6);
  const [table, setTable] = useState(false);
  const w = season[on];

  return (
    <figure className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-frost pb-6">
        <dl aria-live="polite" className="flex flex-wrap gap-x-10 gap-y-3">
          {[
            ["Week of", w.label],
            ["Depth, top station", `${w.depth} cm`],
            ["Snow that week", `${w.snow} cm`],
          ].map(([k, v]) => (
            <div key={k} className="flex min-w-28 flex-col gap-1">
              <dt className="t-small text-slate">{k}</dt>
              <dd className="t-unit">{v}</dd>
            </div>
          ))}
        </dl>
        <button type="button" aria-pressed={table} aria-controls={id} onClick={() => setTable(!table)} className="h-11 rounded-chip border border-ink/32 px-4 text-sm font-semibold transition-colors duration-300 hover:bg-ink hover:text-white">
          {table ? "Show as chart" : "Show as table"}
        </button>
      </div>
      <div id={id}>
        {table ? (
          <table className="w-full text-left">
            <thead className="t-tiny text-slate">
              <tr>
                <th scope="col" className="py-3">Week of</th>
                <th scope="col" className="py-3 text-right">Snow, cm</th>
                <th scope="col" className="py-3 text-right">Depth, cm</th>
              </tr>
            </thead>
            <tbody>
              {season.map((s) => (
                <tr key={s.label} className="border-t border-frost tabular-nums">
                  <th scope="row" className="py-2 font-medium">{s.label}</th>
                  <td className="text-right">{s.snow}</td>
                  <td className="text-right">{s.depth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="no-bar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" tabIndex={0} role="group" aria-label="Season chart. Use the arrow keys to read each week."
            onKeyDown={(e) => {
              const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!by) return;
              e.preventDefault();
              setOn(Math.min(season.length - 1, Math.max(0, on + by)));
            }}
          >
            <svg viewBox={`0 0 ${W} 456`} aria-hidden="true" className="w-full min-w-200">
              <Grid values={[0, 100, 200, 300, 400]} at={yDepth} />
              <path d={`${line}L${x(season.length - 1)} ${yDepth(0)}L${x(0)} ${yDepth(0)}Z`} fill="var(--color-ice)" />
              <path d={line} fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
              <text x={L + 8} y={top.y + 20} fontSize="16" fontWeight="600" fill="var(--color-ink)">Depth at the top station, cm</text>
              <Grid values={[0, 50, 100]} at={ySnow} />
              <text x={L + 8} y={low.y - 14} fontSize="16" fontWeight="600" fill="var(--color-ink)">New snow each week, cm</text>
              <path d={`M${x(on)} ${top.y}V${low.y + low.h}`} stroke="var(--color-shu)" strokeWidth="1.5" />
              {season.map((s, i) => (
                <g key={s.label} onPointerEnter={() => setOn(i)} onClick={() => setOn(i)} className="cursor-pointer">
                  <rect x={L + step * i} y="0" width={step} height="456" fill="transparent" />
                  <rect x={x(i) - step * 0.32} y={ySnow(s.snow)} width={step * 0.64} height={low.y + low.h - ySnow(s.snow)} fill={i === on ? "var(--color-shu)" : "var(--color-steel)"} />
                  {i % 2 === 0 && (
                    <text x={x(i)} y="446" textAnchor="middle" fontSize="15" fill="var(--color-slate)">
                      {s.label}
                    </text>
                  )}
                </g>
              ))}
              <circle cx={x(on)} cy={yDepth(w.depth)} r="6" fill="var(--color-shu)" stroke="#fff" strokeWidth="2.5" />
            </svg>
          </div>
        )}
      </div>
      <figcaption className="t-small text-slate">Sample season, drawn for this concept. It adds up to 11 metres and shows no real winter.</figcaption>
    </figure>
  );
}
