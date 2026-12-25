import { useId, type CSSProperties } from "react";
import { brush, outlines } from "../data/kanji";

const letters = ["風", "花"] as const;
const SPEED = 2600; // units per second

/** Rough length of a path made of M, L, C, H and V commands: enough to time the brush. */
const reach = (d: string) => {
  const n = d.match(/-?\d+/g)!.map(Number);
  return 200 + Math.abs(n[0] - n[n.length - 2]) + Math.abs(n[1] - n[n.length - 1]) * 0.8;
};

/** 風花, uncovered stroke by stroke in the order it is written. */
export function KanjiDraw({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  let at = 0.1;
  const strokes = letters.map((c) =>
    brush[c].map((parts) =>
      parts.map((p) => {
        const len = reach(p.d) / SPEED;
        const start = at;
        at += len + 0.03;
        return { ...p, style: { "--len": `${len.toFixed(2)}s`, "--at": `${start.toFixed(2)}s` } as CSSProperties };
      }),
    ),
  );
  return (
    <svg data-brush viewBox="0 -56 2000 1000" role="img" aria-label="風花, kazahana" className={`overflow-visible ${className}`}>
      {letters.map((c, i) => (
        <g key={c} transform={`translate(${i * 1000} 0)`}>
          <mask id={`${id}-${i}`} maskUnits="userSpaceOnUse" x="0" y="-60" width="1000" height="1100">
            {strokes[i].flat().map((s) => (
              <path key={s.d} d={s.d} pathLength={1} strokeWidth={s.w} className="brush" style={s.style} />
            ))}
            <rect y="-60" width="1000" height="1100" fill="#fff" className="brush-rest" style={{ "--end": `${at.toFixed(2)}s` } as CSSProperties} />
          </mask>
          <path d={outlines[c]} fill="currentColor" mask={`url(#${id}-${i})`} />
        </g>
      ))}
    </svg>
  );
}
