import { Link } from "react-router-dom";
import { roomMeta, rooms } from "../data/rooms";
import { yen } from "../lib/format";
import { ArrowUpRightIcon } from "./icons";

export const RoomRows = ({ except }: { except?: string }) => (
  <ul className="border-b border-frost">
    {rooms
      .filter((r) => r.slug !== except)
      .map((r) => (
        <li key={r.slug} className="border-t border-frost">
          <Link to={`/ryokan/${r.slug}`} className="group flex items-center justify-between gap-4 pt-5 pb-5 lg:pt-5.75 lg:pb-6">
            <span className="flex flex-col gap-1">
              <span className="t-card transition-colors duration-300 group-hover:text-shu">{r.name}</span>
              <span className="t-small text-slate">{roomMeta(r)}</span>
            </span>
            <span className="flex shrink-0 items-center gap-3 sm:gap-4">
              <span className="flex flex-col items-end gap-0.5">
                <span className="text-sm leading-4 text-slate">from</span>
                <span className="text-lg leading-6 font-semibold sm:text-xl">{yen(r.rate)} / night</span>
              </span>
              <ArrowUpRightIcon size={24} className="text-shu transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </li>
      ))}
  </ul>
);
