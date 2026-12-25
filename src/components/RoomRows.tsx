import { Link } from "react-router-dom";
import { roomMeta, rooms, type Room } from "../data/rooms";
import { yen } from "../lib/format";
import { ArrowUpRightIcon } from "./icons";
import { useRail } from "./Rail";

const PAGE = 3;
const row = "group flex items-center justify-between gap-4 pt-5 pb-5 lg:pt-5.75 lg:pb-6";
const go = "shrink-0 text-shu transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

const RoomRow = ({ room: r }: { room: Room }) => (
  <li className="border-t border-frost">
    <Link to={`/ryokan/${r.slug}`} className={row}>
      <span className="flex flex-col gap-1">
        <span className="t-card transition-colors duration-300 group-hover:text-shu">{r.name}</span>
        <span className="t-small text-slate">{roomMeta(r)}</span>
      </span>
      <span className="flex shrink-0 items-center gap-3 sm:gap-4">
        <span className="flex flex-col items-end gap-0.5">
          <span className="text-sm leading-4 text-slate">from</span>
          <span className="text-lg leading-6 font-semibold sm:text-xl">{yen(r.rate)} / night</span>
        </span>
        <ArrowUpRightIcon size={24} className={go} />
      </span>
    </Link>
  </li>
);

/** Rooms with price, three at a time. The arrows are returned on their own, so each page can place them. */
export function useRoomRows(except?: string) {
  const { rail, arrows, index } = useRail({ small: true, noun: "rooms" });
  const list = rooms.filter((r) => r.slug !== except);
  const pages = Array.from({ length: Math.ceil(list.length / PAGE) }, (_, i) => list.slice(i * PAGE, (i + 1) * PAGE));

  const rows = (
    <ul ref={rail} aria-label="Rooms and rates" tabIndex={0} className="no-bar flex snap-x snap-mandatory gap-6 overflow-x-auto">
      {pages.map((page) => (
        <li key={page[0].slug} className="w-full shrink-0 snap-start">
          <ul className="border-b border-frost">
            {page.map((r) => (
              <RoomRow key={r.slug} room={r} />
            ))}
            {page.length < PAGE && (
              <li className="border-t border-frost">
                <Link to="/ryokan#compare" className={row}>
                  <span className="flex flex-col gap-1">
                    <span className="t-card transition-colors duration-300 group-hover:text-shu">Compare the rooms</span>
                    <span className="t-small text-slate">All eight side by side</span>
                  </span>
                  <ArrowUpRightIcon size={24} className={go} />
                </Link>
              </li>
            )}
          </ul>
        </li>
      ))}
    </ul>
  );
  return { rows, arrows, page: index };
}
