import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

/** Sideways rail with its own arrows. Swipe, trackpad, keyboard and buttons all move it by one card. */
export function useRail() {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState<"start" | "middle" | "end">("start");

  const read = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 8;
    setEdge(el.scrollLeft < 8 ? "start" : end ? "end" : "middle");
  }, []);
  useEffect(() => {
    const el = rail.current!;
    read();
    el.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      el.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [read]);

  const move = (by: number) => {
    const el = rail.current!;
    const card = el.firstElementChild as HTMLElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: by * (card.offsetWidth + 24), behavior: calm ? "auto" : "smooth" });
  };
  const arrow = "grid size-13 place-items-center rounded-chip border transition-colors duration-300";
  const live = `${arrow} border-ink bg-ink text-white hover:bg-ridge`;
  const rest = `${arrow} border-ink/20 bg-white`;
  const arrows = (
    <div className="flex gap-3">
      <button type="button" aria-label="Previous" disabled={edge === "start"} onClick={() => move(-1)} className={edge === "start" ? rest : live}>
        <ArrowLeftIcon size={20} />
      </button>
      <button type="button" aria-label="Next" disabled={edge === "end"} onClick={() => move(1)} className={edge === "end" ? rest : live}>
        <ArrowRightIcon size={20} />
      </button>
    </div>
  );
  return { rail, arrows };
}

/** The rail starts on the container edge and runs off the right side of the screen. */
export const RailTrack = ({ railRef, label, children }: { railRef: React.RefObject<HTMLUListElement | null>; label: string; children: ReactNode }) => (
  <ul
    ref={railRef}
    aria-label={label}
    tabIndex={0}
    className="no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[max(1.25rem,calc((100vw-1320px)/2))] px-[max(1.25rem,calc((100vw-1320px)/2))] md:gap-6 md:scroll-px-[max(2rem,calc((100vw-1320px)/2))] md:px-[max(2rem,calc((100vw-1320px)/2))]"
  >
    {children}
  </ul>
);
