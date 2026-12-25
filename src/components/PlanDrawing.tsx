import type { Room } from "../data/rooms";

const U = 60;
const fills = { mat: "#e9ead9", bed: "#fff", bath: "#b9d3dd", table: "#c9a57c", wood: "#efe6da", stone: "#dfe5ea", stair: "#efe6da" };

/** Floor plan on a grid of tatami: one mat is two units by one. */
export const PlanDrawing = ({ room }: { room: Room }) => {
  const { w, h, items, windows } = room.plan;
  const order = [...items].sort((a, b) => Number(a.kind === "bed" || a.kind === "table" || a.kind === "bath") - Number(b.kind === "bed" || b.kind === "table" || b.kind === "bath"));
  return (
    <svg viewBox={`-14 -14 ${w * U + 28} ${h * U + 28}`} role="img" aria-label={`Floor plan of the ${room.name.toLowerCase()}, ${room.size} square metres`} className="w-full">
      {order.map((i, n) => (
        <g key={n}>
          <rect x={i.x * U} y={i.y * U} width={i.w * U} height={i.h * U} fill={fills[i.kind]} stroke="var(--color-ink)" strokeWidth={i.kind === "mat" ? 1 : 1.5} />
          {i.kind === "bed" && <rect x={(i.x + 0.12) * U} y={(i.y + 0.12) * U} width={(i.w - 0.24) * U} height={0.4 * U} fill="var(--color-ice)" stroke="var(--color-ink)" />}
          {i.kind === "bath" && <rect x={(i.x + 0.18) * U} y={(i.y + 0.18) * U} width={(i.w - 0.36) * U} height={(i.h - 0.36) * U} fill="none" stroke="var(--color-ink)" />}
          {i.kind === "stair" && Array.from({ length: 6 }, (_, s) => <path key={s} d={`M${(i.x + (s * i.w) / 6) * U} ${i.y * U}v${i.h * U * 0.45}`} stroke="var(--color-ink)" />)}
          {i.label && (
            <text x={(i.x + i.w / 2) * U} y={(i.y + i.h / 2) * U + (i.kind === "stair" ? 28 : 6)} textAnchor="middle" fontSize="17" fontWeight="500" fill="var(--color-ink)">
              {i.label}
            </text>
          )}
        </g>
      ))}
      <rect x="0" y="0" width={w * U} height={h * U} fill="none" stroke="var(--color-ink)" strokeWidth="6" />
      {windows.map((l, n) => (
        <g key={n}>
          <path d={`M${l[0] * U} ${l[1] * U}L${l[2] * U} ${l[3] * U}`} stroke="var(--color-ice)" strokeWidth="6" />
          <path d={`M${l[0] * U} ${l[1] * U}L${l[2] * U} ${l[3] * U}`} stroke="var(--color-shu)" strokeWidth="2.5" />
        </g>
      ))}
    </svg>
  );
};
