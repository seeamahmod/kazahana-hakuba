import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { SampleNote, Tategaki, TextLink } from "../components/ui";
import { articleBySlug, articles, type Block } from "../data/journal";
import { longDate } from "../lib/dates";
import { NotFound } from "./NotFound";

const Section = ({ block }: { block: Block }) => (
  <section className="flex flex-col gap-4">
    {block.h && <h2 className="t-h3 pt-4">{block.h}</h2>}
    {block.p?.map((p) => <p key={p}>{p}</p>)}
    {block.list && (
      <ul className="flex flex-col gap-2.5">
        {block.list.map((l) => (
          <li key={l} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
            <span aria-hidden="true" className="mt-2.5 size-2 bg-shu" />
            {l}
          </li>
        ))}
      </ul>
    )}
    {block.rows && (
      <div className="no-bar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" tabIndex={0} role="group" aria-label="Table">
        <table className={`w-full text-left text-base ${block.rows.head.length > 3 ? "min-w-150" : ""}`}>
          <thead className="t-tiny text-slate">
            <tr>{block.rows.head.map((h) => <th key={h} scope="col" className="py-3 pr-4">{h}</th>)}</tr>
          </thead>
          <tbody>
            {block.rows.body.map(([first, ...cells]) => (
              <tr key={first} className="border-t border-frost align-top">
                <th scope="row" className="py-3.5 pr-4 font-semibold">{first}</th>
                {cells.map((c) => <td key={c} className="py-3.5 pr-4 text-slate">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
);

export function ArticlePage() {
  const a = articleBySlug(useParams().slug);
  if (!a) return <NotFound />;
  const at = articles.indexOf(a);
  const more = [1, 2].map((n) => articles[(at + n) % articles.length]);

  return (
    <article className="bg-white">
      <header className="bg-ice pt-28 lg:pt-41">
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1fr)_30.5rem] lg:gap-16">
          <div className="flex flex-col gap-8 pb-6 lg:pb-20">
            <p className="t-label flex flex-wrap gap-x-3 gap-y-1 text-slate">
              <Link to="/journal" className="text-shu-deep underline underline-offset-4">Journal</Link>
              <span>{a.topic}</span>
              <span>{a.minutes} min</span>
            </p>
            <h1 className="t-page">{a.title}</h1>
            <p className="t-lead max-w-180 text-[1.5rem] text-slate">{a.lead}</p>
            <p className="t-small text-slate"><time dateTime={a.date}>{longDate(a.date)}</time> · Kazahana house notes</p>
          </div>
          <div className="relative h-90 overflow-hidden rounded-t-tile bg-mist sm:h-120 lg:h-auto lg:min-h-150">
            <Photo priority name={a.photo} alt={a.alt} sizes="(width >= 1024px) 488px, 100vw" />
          </div>
        </div>
      </header>
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_44rem_minmax(0,1fr)] lg:py-24">
        <Tategaki className="text-[4rem] text-shu max-lg:hidden">{a.kanji}</Tategaki>
        <div className="flex flex-col gap-8 text-lg leading-relaxed">
          {a.blocks.map((b, i) => <Section key={i} block={b} />)}
          {a.sources && (
            <div className="t-small flex flex-col gap-1.5 border-t border-frost pt-6 text-slate">
              <p className="font-semibold text-ink">Sources</p>
              {a.sources.map((s) => (
                <p key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-inline">{s.label}</a>
                </p>
              ))}
            </div>
          )}
          <TextLink to={a.next.to} className="text-base">{a.next.label}</TextLink>
          <SampleNote>Kazahana, its people and its prices are invented for a concept website.</SampleNote>
        </div>
      </div>
      <section aria-labelledby="more" className="bg-ice py-16 lg:py-24">
        <div className="wrap">
          <h2 id="more" className="t-h3 pb-8">Read next</h2>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
            {more.map((m) => (
              <li key={m.slug}>
                <Link to={`/journal/${m.slug}`} className="group grid h-full grid-cols-[6.5rem_minmax(0,1fr)] overflow-hidden rounded-tile bg-white sm:grid-cols-[12rem_minmax(0,1fr)] md:grid-cols-[9rem_minmax(0,1fr)] lg:grid-cols-[12rem_minmax(0,1fr)]">
                  <span className="relative min-h-44 bg-mist"><Photo name={m.photo} alt="" sizes="192px" /></span>
                  <span className="flex flex-col justify-between gap-6 p-5 sm:p-7">
                    <span className="t-small text-slate">{m.topic} · {m.minutes} min</span>
                    <span role="heading" aria-level={3} className="t-h3 transition-colors duration-300 group-hover:text-shu">{m.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
