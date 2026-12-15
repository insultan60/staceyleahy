import Reveal from "./Reveal";

export type FaqItem = { q: string; a: string };

/** Accordion FAQ with FAQPage structured data. */
export default function Faq({ title, items, note }: { title: React.ReactNode; items: FaqItem[]; note?: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-14">
        <div>
          <Reveal as="p" variant="fade" className="eyebrow text-gold-600">
            FAQ
          </Reveal>
          <Reveal as="h2" delay={100} className="mt-6 font-display text-4xl leading-[1.05] text-forest-900 sm:text-5xl">
            {title}
          </Reveal>
        </div>
        <div>
          {items.map((f) => (
            <details key={f.q} className="group border-b border-forest-900/15 py-6 first:pt-0">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-2xl text-forest-900 [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span className="mt-1 text-gold-600 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
          {note && <p className="mt-6 text-xs text-ink-soft/80">{note}</p>}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
