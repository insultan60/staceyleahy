import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { agent } from "@/content/site";

export const metadata: Metadata = {
  title: "Book a Consultation with Stacey Leahy | Studio City Real Estate Agent",
  description:
    "Schedule a free consultation with Stacey Leahy, Compass real estate agent in Studio City. Talk through buying, selling or your home's value in Studio City, Burbank, Toluca Lake and Los Angeles.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Book a Consultation with Stacey Leahy",
    description: "Pick a time that suits you for a free call about buying or selling in Los Angeles.",
  },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const schema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Stacey Leahy | Compass",
  url: "https://staceyleahyhomes.com",
  telephone: "+1-424-522-8484",
  email: agent.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: agent.office[0],
    addressLocality: "Studio City",
    addressRegion: "CA",
    postalCode: "91604",
    addressCountry: "US",
  },
  areaServed: agent.areas,
  potentialAction: {
    "@type": "ReserveAction",
    name: "Book a consultation",
    target: { "@type": "EntryPoint", urlTemplate: agent.bookingUrl },
  },
};

export default function BookPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-forest-900 text-ivory">
        <div className="mx-auto max-w-[1440px] px-5 pt-36 pb-16 sm:px-8 lg:px-14 lg:pt-44 lg:pb-20">
          <nav aria-label="Breadcrumb" className="enter text-xs tracking-[0.18em] text-ivory/55 uppercase" style={d(100)}>
            <Link href="/" className="hover:text-gold-300">Home</Link>
            <span className="mx-2 text-gold-400">/</span>
            <span className="text-ivory/85">Book a Consultation</span>
          </nav>
          <h1 className="enter mt-8 font-display text-5xl leading-[0.95] sm:text-7xl" style={d(250)}>
            Book a consultation <em className="text-gold-300">with Stacey.</em>
          </h1>
          <p className="enter mt-6 max-w-2xl text-lg leading-relaxed text-ivory/75" style={d(400)}>
            Pick a time that works for you. Whether you&apos;re buying, selling, or curious what your home is worth in
            Studio City, Burbank, Toluca Lake or Los Angeles, Stacey will walk you through your options personally.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1.6fr_0.9fr] lg:px-14">
          <Reveal>
            <div className="overflow-hidden border border-forest-900/15 bg-white">
              <iframe
                src={agent.bookingEmbed}
                title="Book a consultation with Stacey Leahy"
                className="block h-[760px] w-full sm:h-[680px]"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              Calendar not loading?{" "}
              <a href={agent.bookingUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-gold-500 underline-offset-4">
                Open the booking page in a new tab
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={150} className="space-y-10">
            <div>
              <p className="eyebrow text-gold-600">What to expect</p>
              <ul className="mt-5 space-y-4 text-ink-soft">
                <li><b className="text-forest-900">A real conversation.</b> No pressure, just straight answers about your goals.</li>
                <li><b className="text-forest-900">Local insight.</b> Pricing, timing and neighborhoods, street by street.</li>
                <li><b className="text-forest-900">A clear next step.</b> A plan for buying, selling or valuing your home.</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-gold-600">Prefer to talk now?</p>
              <p className="mt-4 font-display text-3xl text-forest-900">
                <a href={agent.phoneHref} className="hover:text-gold-600">{agent.phone}</a>
              </p>
              <p className="mt-2 text-ink-soft">
                <a href={`mailto:${agent.email}`} className="hover:text-gold-600">{agent.email}</a>
              </p>
              <p className="mt-6 text-sm text-ink-soft">
                Or <Link href="/contact" className="underline decoration-gold-500 underline-offset-4">send a message</Link>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
