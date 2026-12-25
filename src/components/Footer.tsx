import { Link, useLocation } from "react-router-dom";
import { address, footerNav, legalNav } from "../data/nav";
import { BookingCard } from "./BookingCard";
import { InstagramIcon, XIcon, YoutubeIcon } from "./icons";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";

const social = [
  { label: "Kazahana on Instagram", Icon: InstagramIcon },
  { label: "Kazahana on YouTube", Icon: YoutubeIcon },
  { label: "Kazahana on X", Icon: XIcon },
];

/** The booking card belongs to the footer in the design. It steps back where the page already is about booking or contact. */
export function Footer() {
  const { pathname } = useLocation();
  const withCard = !/^\/(book|contact|privacy|terms|ja)\/?$/.test(pathname);

  return (
    <footer lang="en" data-section={pathname === "/" ? "10" : undefined} className={`on-dark bg-ink pb-10 text-white ${withCard ? "pt-16 lg:pt-24" : "pt-16"}`}>
      <div className={`wrap flex flex-col ${withCard ? "gap-16 lg:gap-24" : ""}`}>
        {withCard && <BookingCard />}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[minmax(0,1fr)_repeat(3,14rem)] lg:gap-x-12">
          <div className="flex flex-col gap-5 max-lg:col-span-full">
            <div className="-my-1.75">
              <Logo light />
            </div>
            <p className="max-w-96 text-mist">{address}</p>
            <Newsletter />
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3.5">
              <h2 className="t-label text-steel">{col.title}</h2>
              <ul className="flex flex-col lg:gap-3.5">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="link-line inline-flex items-center font-medium max-lg:min-h-11">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className={`flex flex-col gap-6 border-t border-ridge pt-6 lg:flex-row lg:items-center lg:justify-between ${withCard ? "" : "mt-16"}`}>
          <div className="t-small flex flex-col gap-1 text-steel">
            <p>© 2026 Kazahana Hakuba Mountain Resort. All rights reserved.</p>
            <p>Concept website, not a real resort. Designed and developed by Seeam.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul className="t-small flex flex-wrap gap-x-5 text-steel">
              {legalNav.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-line inline-flex min-h-11 items-center hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex gap-3">
              {social.map(({ label, Icon }) => (
                <li key={label}>
                  <Link to="/contact#follow" aria-label={label} className="grid size-10 place-items-center rounded-chip border border-ridge transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink max-lg:size-11">
                    <Icon size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
