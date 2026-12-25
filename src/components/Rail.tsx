import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

type Options = { small?: boolean; /** Named in the arrow labels when a page has more than one rail */ noun?: string; /** Distance of one move in pixels, for rails that are not made of cards */ step?: number };

/** Sideways rail with its own arrows. Swipe, trackpad, keyboard and buttons all move it by one card. */
export function useRail<T extends HTMLElement = HTMLUListElement>({ small = false, noun = "", step }: Options = {}) {
  const rail = useRef<T>(null);
  const [edge, setEdge] = useState<"start" | "middle" | "end">("start");
  const [index, setIndex] = useState(0);

  const stepOf = useCallback((el: T) => step ?? (el.firstElementChild as HTMLElement).offsetWidth + 24, [step]);
  const read = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 8;
    setEdge(el.scrollLeft < 8 ? "start" : end ? "end" : "middle");
    setIndex(Math.round(el.scrollLeft / stepOf(el)));
  }, [stepOf]);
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
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: by * stepOf(el), behavior: calm ? "auto" : "smooth" });
  };
  const arrows = <Arrows small={small} noun={noun} atStart={edge === "start"} atEnd={edge === "end"} onMove={move} />;
  return { rail, arrows, index };
}

type ArrowsProps = Required<Omit<Options, "step">> & { atStart: boolean; atEnd: boolean; onMove: (by: -1 | 1) => void };

export const Arrows = ({ small, noun, atStart, atEnd, onMove }: ArrowsProps) => {
  const arrow = `grid ${small ? "size-11" : "size-13"} place-items-center rounded-chip border transition-colors duration-300`;
  const live = `${arrow} border-ink bg-ink text-white hover:bg-ridge`;
  const rest = `${arrow} border-ink/20 bg-white`;
  const name = (word: string) => [word, noun].filter(Boolean).join(" ");
  return (
    <div className={small ? "flex gap-2" : "flex gap-3"}>
      <button type="button" aria-label={name("Previous")} disabled={atStart} onClick={() => onMove(-1)} className={atStart ? rest : live}>
        <ArrowLeftIcon size={20} />
      </button>
      <button type="button" aria-label={name("Next")} disabled={atEnd} onClick={() => onMove(1)} className={atEnd ? rest : live}>
        <ArrowRightIcon size={20} />
      </button>
    </div>
  );
};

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
