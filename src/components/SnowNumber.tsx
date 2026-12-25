/** Big number that fills with snow from the ground up. A measuring stake stands beside it while it rises. */
export const SnowNumber = ({ value }: { value: number }) => (
  <p data-snowfill className="t-new relative">
    <span className="ghost absolute inset-0 opacity-0" aria-hidden="true">
      {value}
    </span>
    <span className="fill block">{value}</span>
    <svg aria-hidden="true" width="26" height="112" viewBox="0 0 26 112" className="stake absolute bottom-2 left-full ml-40 text-steel sm:ml-44">
      <path d="M1 0V112" stroke="currentColor" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M1 ${4 + i * 9.4}H${i % 3 ? 7 : 12}`} stroke="currentColor" />
      ))}
      <path className="stake-level" d="M14 108L22 103V113Z" fill="#dd5f48" />
    </svg>
  </p>
);
