import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { metaFor, site } from "../data/seo";
import { useLenis, useScrollFx } from "../lib/motion";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout() {
  const root = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  useScrollFx(root, pathname);

  // The built HTML already carries the right head; keep it in step on later navigation.
  useEffect(() => {
    const meta = metaFor(pathname);
    document.documentElement.lang = meta.lang ?? site.lang;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", location.origin + pathname);
  }, [pathname]);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    if (!firstRender.current && !hash) document.getElementById("main")?.focus({ preventScroll: true });
    firstRender.current = false;
  }, [pathname, hash, lenis]);

  return (
    <div ref={root}>
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-chip bg-shu px-5 py-3 font-semibold text-white focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
