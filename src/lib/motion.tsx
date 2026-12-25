import { createContext, useContext, useEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Lenis runs on the GSAP ticker so scroll-linked effects and the page never drift apart. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1.1, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/*
 * Scroll effects, set with data attributes:
 *   data-reveal, data-stagger          fade and rise once (CSS)
 *   data-brush, data-snowfill, data-stake   start their own CSS animation once half in view
 *   data-drift="0.8"                   photo (or the data-layer with several photos) moves slower than its frame ([parallax n] in the design)
 *   data-float="0.8"                   small card drifts against the page
 *   data-settle                        photo scales down to rest ([scale-on-scroll])
 */
const each = (root: HTMLElement, selector: string, run: (el: HTMLElement) => void) => root.querySelectorAll<HTMLElement>(selector).forEach(run);

function watchEntrances(root: HTMLElement) {
  const watcher = (options: IntersectionObserverInit) => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute("data-in", "");
        io.unobserve(e.target);
      }
    }, options);
    return io;
  };
  const blocks = watcher({ rootMargin: "0px 0px -8% 0px" });
  const moments = watcher({ threshold: 0.5 });
  each(root, "[data-reveal],[data-stagger]", (el) => blocks.observe(el));
  each(root, "[data-brush],[data-snowfill],[data-stake]", (el) => moments.observe(el));
  return () => {
    blocks.disconnect();
    moments.disconnect();
  };
}

const scrubbed = (trigger: Element, start = "top bottom", end = "bottom top") => ({ trigger, start, end, scrub: true });

function linkToScroll(root: HTMLElement) {
  each(root, "[data-drift]", (frame) => {
    const img = frame.querySelector("[data-layer]") ?? frame.querySelector("img");
    // A photo held at its top edge stays still: it has nothing above it to move into view.
    if (!img || getComputedStyle(img).transformOrigin.endsWith(" 0px")) return;
    const travel = (1 - Number(frame.dataset.drift)) * 30;
    gsap.set(img, { scale: 1 + (travel * 2) / 100 });
    gsap.fromTo(img, { yPercent: -travel }, { yPercent: travel, ease: "none", scrollTrigger: scrubbed(frame) });
  });
  each(root, "[data-float]", (el) => {
    gsap.fromTo(el, { y: 0 }, { y: (Number(el.dataset.float) - 1) * 160, ease: "none", scrollTrigger: scrubbed(el.parentElement ?? el, "top top") });
  });
  each(root, "[data-settle]", (frame) => {
    const img = frame.querySelector("img");
    if (img) gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: scrubbed(frame, "top bottom", "bottom 70%") });
  });
}

/** Wires every data-attribute effect inside `root`. Runs again when `key` (the route) changes. */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const stop = watchEntrances(root);
    const ctx = gsap.context(() => linkToScroll(root), root);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      stop();
      ctx.revert();
      window.removeEventListener("load", refresh);
    };
  }, [rootRef, key]);
}
