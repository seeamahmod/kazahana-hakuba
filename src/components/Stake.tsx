/** Snow stake: a ruler from 0 to 400 cm with the snow standing against it. Heights are in centimetres. */
export function Stake({ depth, fresh, max = 400 }: { depth: number; fresh: number; max?: number }) {
  const H = 480;
  const y = (cm: number) => H - (cm / max) * H;
  const ticks = Array.from({ length: max / 10 + 1 }, (_, i) => i * 10);
  return (
    <svg data-stake viewBox="0 -10 260 500" role="img" aria-label={`Snow stake at the top station: ${depth} centimetres, of which ${fresh} are new`} className="h-90 w-auto max-w-full overflow-visible lg:h-125">
      <g className="stake-snow" style={{ transformOrigin: `0 ${H}px` }}>
        <path d={`M0 ${H}V${y(depth) + 5}C40 ${y(depth) - 6} 90 ${y(depth) + 7} 130 ${y(depth)}S220 ${y(depth) - 5} 260 ${y(depth) + 3}V${H}Z`} fill="#fff" />
        <path d={`M0 ${H}V${y(depth - fresh) + 3}C60 ${y(depth - fresh) - 4} 120 ${y(depth - fresh) + 6} 180 ${y(depth - fresh)}S240 ${y(depth - fresh) - 2} 260 ${y(depth - fresh) + 2}V${H}Z`} fill="var(--color-mist)" />
      </g>
      <rect x="110" y="0" width="40" height={H} fill="var(--color-shu)" />
      {ticks.map((t) => (
        <path key={t} d={`M110 ${y(t)}H${t % 50 ? 118 : 128}`} stroke="#fff" strokeWidth={t % 50 ? 1 : 2} />
      ))}
      {ticks.filter((t) => t % 100 === 0 && t > 0 && t < max).map((t) => (
        <text key={t} x="146" y={y(t) + 6} textAnchor="end" fill="#fff" fontFamily="var(--font-display)" fontWeight="600" fontSize="17">
          {t / 100}
        </text>
      ))}
    </svg>
  );
}
