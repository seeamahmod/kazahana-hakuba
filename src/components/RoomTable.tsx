import { rooms } from "../data/rooms";
import { yen } from "../lib/format";
import { useRail } from "./Rail";

const rows: [string, ...string[]][] = [
  ["Size", ...rooms.map((r) => `${r.size} m²`)],
  ["Guests", ...rooms.map((r) => (r.guests === 1 ? "One" : `Up to ${r.guests}`))],
  ...rooms[0].facts.map(([k], n): [string, ...string[]] => [k, ...rooms.map((r) => r.facts[n][1])]),
  ["Winter, from", ...rooms.map((r) => yen(r.rate))],
  ["Peak nights", ...rooms.map((r) => yen(r.peak))],
  ["June to October", ...rooms.map((r) => yen(r.summer))],
  ["Good for", ...rooms.map((r) => r.goodFor)],
];
/** Width of one room column, and what one press of an arrow moves. */
const COLUMN = 208;
const first = "sticky left-0 z-10 bg-white pr-4";

/** All rooms side by side. The first column stays in place while the rooms move under it. */
export function RoomTable() {
  const { rail, arrows } = useRail<HTMLDivElement>({ small: true, noun: "rooms to compare", step: COLUMN });
  return (
    <>
      <div className="flex items-center justify-between gap-6 pb-6">
        <p className="t-small text-slate">Swipe or use the arrows to see all {rooms.length}.</p>
        {arrows}
      </div>
      <div ref={rail} className="no-bar relative snap-x snap-proximity scroll-pl-28 overflow-x-auto md:scroll-pl-40" tabIndex={0} role="group" aria-label="Room comparison">
        <table className="table-fixed text-left [--label:7rem] md:[--label:10rem]" style={{ width: `calc(var(--label) + ${rooms.length * COLUMN}px)` }}>
          <thead>
            <tr>
              <td className={`${first} w-28 md:w-40`} />
              {rooms.map((r) => (
                <th key={r.slug} scope="col" className="t-card snap-start pr-6 pb-5 align-bottom">
                  {r.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([k, ...cells]) => (
              <tr key={k} className="border-t border-frost">
                <th scope="row" className={`${first} py-3.5 align-top font-normal text-slate`}>{k}</th>
                {cells.map((c, n) => (
                  <td key={n} className="py-3.5 pr-6 align-top font-medium">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
