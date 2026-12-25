import { Accordion } from "../components/Accordion";
import { Button, Eyebrow } from "../components/ui";
import { homeFaq } from "../data/faq";

export const FaqBand = () => (
  <section data-section="09" aria-labelledby="faq-title" className="section-y bg-white">
    <div className="wrap grid gap-12 lg:grid-cols-[24rem_minmax(0,1fr)] lg:items-start lg:gap-24">
      <div className="flex flex-col items-start gap-7 lg:sticky lg:top-24">
        <Eyebrow>FAQ</Eyebrow>
        <h2 id="faq-title" className="t-h2 max-w-96">Hakuba ski trip questions, answered</h2>
        <p className="max-w-96 text-slate">Still deciding? Our concierge team in Hakuba replies within one day, in English or Japanese.</p>
        <Button to="/contact">Ask our concierge</Button>
      </div>
      <Accordion items={homeFaq} />
    </div>
  </section>
);
