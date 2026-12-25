import { faces, lifts, runs, type Level, type Run } from "../data/mountain";

const colour: Record<Level, string> = { green: "var(--color-run-green)", blue: "var(--color-run-blue)", red: "var(--color-run-red)", black: "var(--color-run-black)" };

/** A soft S curve from start to end, swinging sideways by `sway`. */
const curve = ([x1, y1, x2, y2, sway]: Run["line"]) => {
  const mx = (x1 + x2) / 2 + sway;
  const my = (y1 + y2) / 2;
  const third = (y2 - y1) / 3;
  return `M${x1} ${y1}C${x1 + sway * 0.9} ${y1 + third * 0.6} ${mx + sway * 0.5} ${my - third * 0.5} ${mx} ${my}S${x2 - sway * 0.8} ${y2 - third * 0.5} ${x2} ${y2}`;
};

/** Point on that curve, t from 0 (top) to 1 (bottom). */
const pointAt = (line: Run["line"], t: number) => {
  const n = curve(line).match(/-?\d+(\.\d+)?/g)!.map(Number);
  const [x0, y0, c1x, c1y, c2x, c2y, mx, my, c4x, c4y, x3, y3] = n;
  const upper = t < 0.5;
  const k = upper ? t * 2 : t * 2 - 1;
  const mix = (a: number, b: number, c: number, d: number) => (1 - k) ** 3 * a + 3 * (1 - k) ** 2 * k * b + 3 * (1 - k) * k * k * c + k ** 3 * d;
  return upper ? { x: mix(x0, c1x, c2x, mx), y: mix(y0, c1y, c2y, my) } : { x: mix(mx, 2 * mx - c2x, c4x, x3), y: mix(my, 2 * my - c2y, c4y, y3) };
};

/** Every number sits near the middle of its run, moved along the line until it touches no other number. */
const numbers = new Map<number, { x: number; y: number }>();
for (const r of runs) {
  const spots = [0.5, 0.6, 0.4, 0.7, 0.3, 0.8].map((t) => pointAt(r.line, t));
  const free = spots.find((s) => [...numbers.values()].every((o) => Math.abs(o.x - s.x) > 28 || Math.abs(o.y - s.y) > 26));
  numbers.set(r.no, free ?? spots[0]);
}

/* The mountain: flat facets, light from the right. */
const facets = [
  { d: "M0 330L120 262L262 210L330 262L430 330L520 210L606 74L662 116L742 226L820 300L934 212L1010 262L1104 346L1200 300V720H0Z", fill: "#fff" },
  { d: "M262 210L330 262L300 400L372 660L212 700L240 420Z", fill: "#f1f4f7" },
  { d: "M262 210L240 420L96 700H0V330L120 262Z", fill: "#dfe6ec" },
  { d: "M606 74L590 250L540 420L556 690L400 700L430 330L520 210Z", fill: "#dfe6ec" },
  { d: "M606 74L590 250L540 420L556 690L690 700L660 420L640 230Z", fill: "#eef2f5" },
  { d: "M934 212L916 400L880 700H720L766 440L820 300Z", fill: "#dfe6ec" },
  { d: "M934 212L916 400L880 700H1010L980 430Z", fill: "#f1f4f7" },
  { d: "M1104 346L1090 520L1130 720H1200V300Z", fill: "#e6ebf0" },
];
const labels = [
  { id: "kokusai", x: 40, y: 380 },
  { id: "kita", x: 398, y: 150 },
  { id: "sakka", x: 1144, y: 380 },
] as const;

/* Birch woods around the runs, as short strokes. */
const birches = [[60, 600], [84, 560], [150, 560], [196, 520], [270, 540], [290, 470], [352, 530], [404, 560], [440, 600], [446, 520], [386, 470], [106, 480], [130, 420], [700, 590], [722, 560], [748, 600], [700, 520], [1150, 640], [1164, 600], [1100, 540], [820, 560], [812, 600], [506, 560], [640, 540], [660, 580]];

type Props = { shown: Run[]; active: number | null; onPick: (no: number) => void };

/** Drawn trail map. It is a picture of the list beside it, so it is hidden from screen readers. */
export const TrailMap = ({ shown, active, onPick }: Props) => (
  <svg viewBox="0 0 1200 720" aria-hidden="true" className="w-full min-w-215 rounded-tile bg-mist">
    {facets.map((f) => (
      <path key={f.d} d={f.d} fill={f.fill} />
    ))}
    {birches.map(([x, y]) => (
      <path key={`${x}-${y}`} d={`M${x} ${y}v-26m0 8l6-6m-6 12l-6-6m18 14v-22m0 8l-5-5`} stroke="var(--color-steel)" strokeWidth="1.6" fill="none" />
    ))}
    {lifts.map((l) => (
      <g key={l.name} opacity={l.open ? 1 : 0.5}>
        <path d={`M${l.line[0]} ${l.line[1]}L${l.line[2]} ${l.line[3]}`} stroke="var(--color-slate)" strokeWidth="1.4" strokeDasharray={l.open ? "1 5" : "8 6"} strokeLinecap="round" />
        <rect x={l.line[0] - 4} y={l.line[1] - 4} width="8" height="8" fill="var(--color-slate)" />
        <rect x={l.line[2] - 4} y={l.line[3] - 4} width="8" height="8" fill="#fff" stroke="var(--color-slate)" strokeWidth="2" />
      </g>
    ))}
    {shown.map((r) => {
      const on = r.no === active;
      const d = curve(r.line);
      return (
        <g key={r.no} onClick={() => onPick(r.no)} className="cursor-pointer">
          <path d={d} fill="none" stroke="transparent" strokeWidth="18" />
          <path d={d} fill="none" stroke="#fff" strokeWidth={on ? 11 : 6} opacity={0.9} />
          <path key={on ? "on" : "off"} d={d} pathLength={1} data-on={on ? "" : undefined} fill="none" stroke={colour[r.level]} strokeWidth={on ? 6.5 : 3} opacity={active && !on ? 0.45 : 1} className="run-line" />
          {r.night && <circle cx={r.line[2]} cy={r.line[3] - 26} r="4" fill="#f4b942" stroke="var(--color-ink)" />}
        </g>
      );
    })}
    {shown.map((r) => {
      const on = r.no === active;
      const { x, y } = numbers.get(r.no)!;
      return (
        <g key={r.no} onClick={() => onPick(r.no)} className="cursor-pointer" opacity={active && !on ? 0.6 : 1}>
          <rect x={x - 12} y={y - 11} width="24" height="22" fill={colour[r.level]} stroke="#fff" strokeWidth={on ? 3 : 1.2} />
          <text x={x} y={y + 6} textAnchor="middle" fontFamily="var(--font-display)" fontWeight="600" fontSize="17" fill="#fff">
            {r.no}
          </text>
        </g>
      );
    })}
    {labels.map((l) => {
      const f = faces.find((x) => x.id === l.id)!;
      return (
        <text key={l.id} x={l.x} y={l.y} fontFamily="var(--font-mincho)" fontSize="34" fill="var(--color-shu)">
          {[...f.kanji].map((c, i) => (
            <tspan key={i} x={l.x} dy={i ? 40 : 0}>
              {c}
            </tspan>
          ))}
        </text>
      );
    })}
    <g fontFamily="var(--font-display)" fontWeight="600" fontSize="22" fill="var(--color-ink)">
      <text x="606" y="58" textAnchor="middle">1,840 M</text>
      <text x="934" y="198" textAnchor="middle">1,400 M</text>
      <text x="262" y="196" textAnchor="middle">1,430 M</text>
    </g>
    <g transform="translate(980 690)">
      <path d="M-22 14V0L0 -12L22 0V14Z" fill="var(--color-shu)" />
      <text x="32" y="12" fontFamily="var(--font-display)" fontWeight="600" fontSize="20" fill="var(--color-ink)">RYOKAN, 760 M</text>
    </g>
  </svg>
);
