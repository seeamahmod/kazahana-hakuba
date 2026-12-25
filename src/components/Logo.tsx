import { Link } from "react-router-dom";

export const Logo = ({ light = false }: { light?: boolean }) => (
  <Link to="/" aria-label="Kazahana, home" className={`inline-flex min-h-11 items-center gap-2.5 leading-none ${light ? "text-white" : "text-ink"}`}>
    <span className="font-display text-[1.875rem] leading-none font-semibold tracking-[0.08em] uppercase">Kazahana</span>
    <span lang="ja" className={`font-mincho text-[1.25rem] leading-none font-medium ${light ? "text-[#dd5f48]" : "text-shu"}`}>
      風花
    </span>
  </Link>
);
