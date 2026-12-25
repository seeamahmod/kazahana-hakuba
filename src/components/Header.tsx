import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ja } from "../data/ja";
import { mainNav, moreNav } from "../data/nav";
import { useLenis } from "../lib/motion";
import { CloseIcon, MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { Button } from "./ui";

/* These pages open on navy or on a dark photo, so the header starts with light text there. */
const opensDark = (path: string) => /^\/(onsen|snow-report)\/?$/.test(path);

/** Leaves while reading down the page and returns as soon as the visitor scrolls up. */
function useHeaderState() {
  const [state, setState] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setState({ hidden: y > last && y > 160, raised: y > 24 });
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

function LanguageSwitch({ japanese, light, className = "" }: { japanese: boolean; light: boolean; className?: string }) {
  const quiet = light ? "text-mist hover:text-white" : "text-slate hover:text-ink";
  return (
    <Link
      to={japanese ? "/" : "/ja"}
      hrefLang={japanese ? "en" : "ja"}
      aria-label={japanese ? "Read this website in English" : "日本語ページへ (Japanese summary)"}
      className={`flex min-h-11 items-center text-sm leading-none font-medium whitespace-nowrap transition-colors duration-300 ${quiet} ${className}`}
    >
      EN · 日本語
    </Link>
  );
}

export function Header() {
  const { hidden, raised } = useHeaderState();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const japanese = pathname.startsWith("/ja");
  const light = !raised && opensDark(pathname);
  const close = useCallback(() => setOpen(false), []);
  useEffect(close, [pathname, close]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b [transition:translate_.5s_var(--ease-out-soft),background-color_.2s,border-color_.2s] ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""} ${raised ? "border-frost bg-ice" : "border-transparent"} ${light ? "on-dark" : ""}`}
      >
        <div className={`wrap flex items-center justify-between gap-6 transition-[padding] duration-500 ease-out-soft ${raised ? "py-3" : "py-4 lg:py-6"}`}>
          <Logo light={light} />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-6 desk:gap-10">
              {mainNav.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className={`link-line block py-1.5 leading-tight font-medium whitespace-nowrap ${light ? "text-white" : "text-ink"}`}>
                    {japanese ? ja.nav[l.to] : l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-4 lg:gap-6">
            <LanguageSwitch japanese={japanese} light={light} className="max-[359px]:hidden" />
            <span className="hidden lg:block">
              <Button to="/book" tone={light ? "white" : "ink"}>
                {japanese ? ja.bookNav : "Book your stay"}
              </Button>
            </span>
            <button type="button" aria-label="Open menu" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)} className={`grid size-11 place-items-center rounded-chip lg:hidden ${light ? "bg-white text-ink" : "bg-ink text-white"}`}>
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>
      {open && <MobileMenu onClose={close} japanese={japanese} />}
    </>
  );
}

function MobileMenu({ onClose, japanese }: { onClose: () => void; japanese: boolean }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis?.stop();
    const items = () => Array.from(panel.current!.querySelectorAll<HTMLElement>("a,button"));
    items()[1]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const all = items();
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? all[all.length - 1] : all[0]).focus();
    };
    // The panel only exists below the desktop layout.
    const wide = window.matchMedia("(width >= 1024px)");
    wide.addEventListener("change", onClose);
    document.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", onClose);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      lenis?.start();
      opener?.focus?.();
    };
  }, [lenis, onClose]);

  return (
    <div ref={panel} data-lenis-prevent role="dialog" aria-modal="true" aria-label="Menu" className="on-dark fixed inset-0 z-50 flex animate-[menu-in_.4s_var(--ease-out-soft)] flex-col overflow-y-auto bg-ink text-white lg:hidden">
      <div className="wrap flex items-center justify-between py-4">
        <Logo light />
        <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-11 place-items-center rounded-chip border border-white/32">
          <CloseIcon />
        </button>
      </div>
      <nav aria-label="Mobile" className="wrap flex grow flex-col justify-between gap-8 pt-2 pb-8">
        <ul>
          {mainNav.map((l, i) => (
            <li key={l.to} className="border-t border-ridge">
              <NavLink to={l.to} onClick={onClose} className="flex items-baseline justify-between gap-5 py-3 font-display text-[2.5rem] leading-none font-semibold uppercase aria-[current=page]:text-mist">
                {japanese ? ja.nav[l.to] : l.label}
                <span className="t-index text-[#dd5f48]">0{i + 1}</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-2 gap-x-4 border-t border-ridge pt-4">
          {moreNav.map((l) => (
            <li key={l.to}>
              <Link to={l.to} onClick={onClose} className="flex min-h-11 items-center text-mist">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-6">
          <Button to="/book" tone="shu" onClick={onClose} className="grow">
            {japanese ? ja.bookNav : "Book your stay"}
          </Button>
          <LanguageSwitch japanese={japanese} light />
        </div>
      </nav>
    </div>
  );
}
