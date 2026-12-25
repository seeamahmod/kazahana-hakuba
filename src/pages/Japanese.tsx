import { KanjiDraw } from "../components/KanjiDraw";
import { Kazahana } from "../components/Kazahana";
import { Photo } from "../components/Photo";
import { Button, TextLink } from "../components/ui";
import { ja } from "../data/ja";

/** Headings in Mincho: the condensed Latin face has no Japanese characters. */
const h2 = "font-mincho text-[2rem] leading-[1.35] font-medium lg:text-[2.75rem]";

export const Japanese = () => (
  <div lang="ja" className="[line-break:strict] [word-break:auto-phrase]">
    <div className="relative">
      <Kazahana flakes={14} />
      <header className="pt-28 pb-14 lg:pt-41 lg:pb-20">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_30.5rem] lg:gap-16">
          <div className="flex flex-col gap-8">
            <h1 className="font-mincho text-[clamp(2.25rem,1.2rem+4.4vw,5rem)] leading-[1.25] font-medium">{ja.title}</h1>
            <p className="max-w-160 text-lg leading-[1.9] text-slate">{ja.intro}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-ink/20 pt-7">
            {ja.numbers.map(([n, u, t]) => (
              <div key={t} className="flex flex-col-reverse justify-end gap-1.5">
                <dt className="t-small text-slate">{t}</dt>
                <dd className="flex items-end gap-1.5">
                  <span className="t-stat">{n}</span>
                  <span className="pb-1 text-lg text-shu">{u}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="wrap">
        <div data-ledge data-settle className="relative h-80 overflow-hidden rounded-tile bg-mist md:h-140">
          <Photo priority name="hero-ridge" alt="青空の下、北アルプスを背に新雪を滑るスキーヤー" sizes="(width >= 1366px) 1480px, 112vw" />
        </div>
      </div>
    </div>

    <section aria-labelledby="ja-name" className="section-y">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
        <KanjiDraw className="w-full max-w-140 text-shu" />
        <div className="flex flex-col gap-6">
          <h2 id="ja-name" className={h2}>{ja.name.heading}</h2>
          <p className="text-lg leading-[1.9] text-slate">{ja.name.text}</p>
        </div>
      </div>
    </section>

    <section aria-label="ご案内" className="section-y bg-white">
      <div className="wrap">
        {ja.sections.map((s) => (
          <article key={s.heading} className="grid gap-x-12 gap-y-4 border-t border-frost py-9 lg:grid-cols-[8rem_16rem_minmax(0,1fr)] lg:py-12">
            <span aria-hidden="true" className="font-mincho text-[4rem] leading-none text-shu lg:text-[6rem]">{s.kanji}</span>
            <h2 className={h2}>{s.heading}</h2>
            <div className="flex flex-col items-start gap-4">
              <p className="max-w-170 text-lg leading-[1.9] text-slate">{s.text}</p>
              <TextLink to={s.to}>{s.link}</TextLink>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section aria-labelledby="ja-access" className="section-y">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="flex flex-col gap-6">
          <h2 className={h2}>{ja.prices.heading}</h2>
          <dl className="border-b border-ink/20">
            {ja.prices.rows.map(([k, v, n]) => (
              <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-ink/20 py-4">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-right">
                  <span className="text-xl font-semibold">{v}</span>
                  <span className="t-small block text-slate">{n}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="t-small text-slate">{ja.prices.note}</p>
        </div>
        <div className="flex flex-col items-start gap-6">
          <h2 id="ja-access" className={h2}>{ja.access.heading}</h2>
          <p className="text-lg leading-[1.9] text-slate">{ja.access.text}</p>
          <TextLink to="/getting-to-hakuba">{ja.access.link}</TextLink>
        </div>
      </div>
    </section>

    <section aria-label={ja.closing.heading} className="on-dark bg-shu py-16 text-white lg:py-24">
      <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-4">
          <h2 className={h2}>{ja.closing.heading}</h2>
          <p>{ja.closing.text}</p>
          <p className="t-small max-w-160 border-l-2 border-white pl-4">{ja.concept}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/book">{ja.closing.book}</Button>
          <Button to="/contact" tone="lineLight" arrow={false}>{ja.closing.contact}</Button>
        </div>
      </div>
    </section>
  </div>
);
