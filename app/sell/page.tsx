import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq, { type FaqItem } from "@/components/Faq";
import ValuationForm from "@/components/ValuationForm";
import ButtonLink from "@/components/ui/ButtonLink";
import { closingLabel, featuredClosings, images } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Sell Your House in Studio City | Listing Agent Stacey Leahy" },
  description: "Sell your Studio City home faster, for more. Stacey Leahy, a Compass listing agent, handles pricing, prep and marketing. Get your home value.",
  keywords: ["sell my house Studio City", "sell my home Studio City", "list my home Studio City", "Studio City listing agent", "full-service listing agent Los Angeles", "concierge home selling Los Angeles", "home value Studio City", "free home valuation Studio City"],
};

const CONCIERGE = [
  ["Smart", "Stacey helps you choose the improvements with the greatest return on investment, so you spend only where it pays off."],
  ["Fast", "The process is built for speed. Work can begin right away, so your Studio City home reaches the market sooner."],
  ["Transparent", "Compass fronts the cost of eligible services. Nothing is due until closing.*"],
  ["Easy", "Stacey coordinates every vendor and stays by your side from the first estimate to the final walk-through."],
];

const SERVICES = ["Staging", "Painting", "Flooring", "Floor repair", "Carpet", "Deep-cleaning", "Decluttering", "Landscaping", "Cosmetic renovations"];

const EXCLUSIVE = [
  ["Test your price without risk", "Get buyer feedback on your aspirational price without days on market or public price drops."],
  ["Soft launch before you're ready", "Reach buyers before you invest time and money in preparing the home for the public."],
  ["Generate buzz", "Like a movie trailer, a Private Exclusive tells buyers something is coming, weeks or months ahead."],
  ["Launch twice", "Your home appears first on Compass.com, then again when it goes live on the MLS and the major home-search sites."],
  ["Keep it private", "Photos and floor plans are shared only with Compass agents and their qualified clients until you choose to go public."],
];

const STEPS = [
  ["Consultation", "We talk through your goals, your timeline and the number you need to net from the sale."],
  ["Pricing strategy", "Stacey prepares a Comparative Market Analysis based on what has actually sold near you, then recommends a list price and a plan to support it."],
  ["Preparation", "Together you decide which repairs, improvements and staging make sense. Compass Concierge can cover the upfront costs until closing.*"],
  ["Marketing and launch", "Professional photography and a phased launch put your home in front of the right buyers before it goes public."],
  ["Offers and negotiation", "Stacey reviews every offer with you, covering price, terms and contingencies, and negotiates on your behalf."],
  ["Escrow to closing", "She manages inspections, the appraisal and paperwork until the keys change hands."],
];

const AREAS = [
  { name: "Studio City", href: "/neighborhoods/studio-city", text: "Stacey's home base, with condos near Ventura Boulevard, houses on the flats and estates in the hills." },
  { name: "Toluca Lake", href: "/neighborhoods/toluca-lake", text: "A quiet, tree-lined enclave next to the studios, where buyers pay close attention to street and setting." },
  { name: "Burbank", href: "/neighborhoods/burbank", text: "A city of its own with strong demand from families and studio professionals, where pricing starts with the block." },
];

const FAQS: FaqItem[] = [
  { q: "When is the best time to sell a house in Los Angeles?", a: "Spring has traditionally brought the most buyer activity in Los Angeles, but the best time to sell is when your home is ready and your own plans line up. A pricing and prep plan matters more than the calendar." },
  { q: "How long does it take to sell a house in Studio City?", a: "Timing depends on price, condition and launch strategy, plus roughly a month in escrow once you accept an offer. That is why preparation starts before the home goes public. Stacey can walk you through what similar homes near you have taken to sell." },
  { q: "How much does it cost to sell a house in California?", a: "Selling costs usually include agent commission, escrow and title fees, transfer taxes and any preparation or repairs. Commission is negotiable. Compass Concierge can cover eligible preparation costs until closing.*" },
  { q: "How much is my Studio City home worth?", a: "Your home's value depends on what comparable homes have actually sold for nearby, plus its condition and upgrades. Online estimates can miss those details. Stacey prepares a personal Comparative Market Analysis at no cost. Request one using the form above." },
  { q: "Should I renovate before selling?", a: "Some updates pay off and many don't, so renovate only where the return is clear. Stacey helps you choose improvements with the strongest return on investment, and Compass Concierge can front the cost until closing.*" },
  { q: "Can I sell my house and buy another at the same time?", a: "Yes, and the key is planning the timing and contingencies before you list. Stacey coordinates both sides so you aren't carrying two homes longer than you need to." },
];

export default function SellPage() {
  return (
    <>
      <PageHero
        eyebrow="Sell"
        crumbs={[{ label: "Sell" }]}
        title={
          <>
            Sell your house in Studio City <em className="text-gold-300">faster, for more.</em>
          </>
        }
        intro="Stacey Leahy is a Studio City listing agent who handles pricing strategy, home preparation and marketing from start to finish. With Compass Concierge, you pay nothing for home improvements until closing.*"
        image={images.sell}
        imageAlt="Bright, renovated living room in a Studio City home prepared for sale"
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="#valuation">What&apos;s my home worth?</ButtonLink>
          <ButtonLink href="/behind-the-deal" variant="outline">
            See recent closings
          </ButtonLink>
        </div>
        <p className="mt-6 text-xs text-ivory/70">*Compass Concierge is subject to terms and eligibility.</p>
      </PageHero>

      {/* Listing agent intro */}
      <section className="bg-ivory pt-28 sm:pt-36">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-14">
          <Reveal as="h2" className="font-display text-4xl leading-[1.05] text-forest-900 sm:text-5xl">
            A Studio City listing agent who plans every sale <em className="text-gold-600">like a deal.</em>
          </Reveal>
          <Reveal delay={150} className="space-y-6 text-lg leading-relaxed text-ink-soft">
            <p>
              Before she sold homes, Stacey worked as an accountant, a banker and a sales leader. She still treats every
              listing the same way: study the numbers, set a price the market will respect, and negotiate with clarity
              and kindness.
            </p>
            <p>
              If you&apos;re ready to sell in Studio City, Toluca Lake, Burbank or Sherman Oaks, she guides you through each
              decision, from the first walk-through to the day you hand over the keys.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Concierge */}
      <section className="bg-ivory py-28 sm:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <div>
              <Reveal as="p" variant="fade" className="eyebrow flex items-center gap-4 text-gold-600">
                <span className="block h-px w-12 bg-gold-500" />
                Compass Concierge
              </Reveal>
              <Reveal as="h2" delay={100} className="mt-6 font-display text-5xl leading-[1.02] text-forest-900 sm:text-7xl">
                Improve now, <em className="text-gold-600">pay at closing.</em>
              </Reveal>
            </div>
            <Reveal as="p" delay={200} className="max-w-lg text-lg leading-relaxed text-ink-soft lg:justify-self-end">
              Homes that are well prepared sell faster and for more, but upfront costs stop many sellers from doing the
              work. With Compass Concierge, Compass fronts the cost of eligible home improvements, and you pay nothing
              until closing.*
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
            <Reveal variant="wipe" className="arch-sm relative min-h-[420px] overflow-hidden lg:min-h-full">
              <Image src={images.interiorFireplace.src} alt="Living room with fireplace updated through Compass Concierge" fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
            </Reveal>
            <dl className="grid gap-px bg-forest-900/15 sm:grid-cols-2">
              {CONCIERGE.map(([title, body], i) => (
                <Reveal key={title} delay={i * 100} className="group bg-ivory p-8 transition-colors duration-500 hover:bg-forest-900 sm:p-10">
                  <dt className="flex items-baseline justify-between font-display text-4xl text-forest-900 transition-colors group-hover:text-gold-300">
                    {title}
                    <span className="text-lg text-gold-600 group-hover:text-gold-300">0{i + 1}</span>
                  </dt>
                  <dd className="mt-4 leading-relaxed text-ink-soft transition-colors group-hover:text-ivory/75">{body}</dd>
                </Reveal>
              ))}
            </dl>
          </div>

          <Reveal className="mt-14">
            <p className="eyebrow text-ink-soft">Covered services</p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {SERVICES.map((s) => (
                <li key={s} className="arch-sm border border-forest-900/20 px-6 pt-3 pb-2.5 text-forest-800 transition-colors hover:border-gold-500 hover:bg-gold-500/10">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-ink-soft/80">*Compass Concierge is subject to terms and eligibility.</p>
          </Reveal>
        </div>
      </section>

      {/* Private Exclusives */}
      <section className="bg-sand py-28 sm:py-36">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal as="p" variant="fade" className="eyebrow text-gold-600">
              A smarter way to list your Studio City home
            </Reveal>
            <Reveal as="h2" delay={100} className="mt-6 font-display text-5xl leading-[1.02] text-forest-900 sm:text-6xl">
              Who says you only get <em className="text-gold-600">one first impression?</em>
            </Reveal>
            <Reveal as="p" delay={200} className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
              How your home launches shapes its price. Stacey uses Compass&apos;s phased marketing to test demand first and
              go public from a position of strength.
            </Reveal>
          </div>
          <ol>
            {EXCLUSIVE.map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 80} className="flex gap-8 border-b border-forest-900/15 py-9 first:pt-0">
                <span className="font-display text-3xl text-gold-600">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-3xl text-forest-900">{title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-ink-soft">{body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Process */}
      <section className="bg-forest-900 py-28 text-ivory sm:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal as="p" variant="fade" className="eyebrow text-gold-300">
            The selling process
          </Reveal>
          <Reveal as="h2" delay={100} className="mt-6 max-w-3xl font-display text-5xl leading-[1.02] sm:text-6xl">
            How I sell your home, <em className="text-gold-300">step by step.</em>
          </Reveal>
          <ol className="mt-16 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 80} className="bg-forest-900 p-8 sm:p-10">
                <span className="font-display text-3xl text-gold-300">0{i + 1}</span>
                <h3 className="mt-4 font-display text-3xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/70">{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Home Everything */}
      <section className="bg-ivory py-28 sm:py-36">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-14">
          <div>
            <Reveal as="p" variant="fade" className="eyebrow text-gold-600">
              Home Everything
            </Reveal>
            <Reveal as="h2" delay={100} className="mt-6 font-display text-5xl leading-[1.02] text-forest-900 sm:text-6xl">
              Staging, repairs and moving, <em className="text-gold-600">handled.</em>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="text-lg leading-relaxed text-ink-soft">
              Selling a home shouldn&apos;t feel like a second job. Stacey&apos;s Home Everything approach means she coordinates
              the people and projects around your sale, so you can focus on what comes next.
            </p>
            <div className="mt-8">
              <ButtonLink href="/book">Talk through your plan with Stacey</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Valuation */}
      <section id="valuation" className="relative isolate scroll-mt-24 overflow-hidden bg-forest-900 text-ivory">
        <Image src={images.valuation.src} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-900 via-forest-900/95 to-forest-900/80" />
        <div className="mx-auto grid max-w-[1440px] gap-16 px-5 py-28 sm:px-8 sm:py-36 lg:grid-cols-[0.8fr_1.2fr] lg:px-14">
          <div>
            <Reveal as="p" variant="fade" className="eyebrow text-gold-300">
              Home valuation
            </Reveal>
            <Reveal as="h2" delay={100} className="mt-6 font-display text-5xl leading-[1.02] sm:text-7xl">
              What&apos;s your Studio City home <em className="text-gold-300">worth today?</em>
            </Reveal>
            <Reveal as="p" delay={200} className="mt-8 max-w-md text-lg leading-relaxed text-ivory/70">
              Online estimates miss renovations, character and the street you&apos;re on. Stacey prepares a personal
              Comparative Market Analysis based on what has actually sold nearby.
            </Reveal>
          </div>
          <Reveal delay={200} className="border border-ivory/15 bg-forest-950/50 p-8 backdrop-blur-sm sm:p-12">
            <ValuationForm />
          </Reveal>
        </div>
      </section>

      {/* Recent closings strip */}
      <section className="bg-ivory py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <Reveal as="h2" className="font-display text-4xl text-forest-900 sm:text-5xl">
                Recent home sales in <em className="text-gold-600">Studio City, Toluca Lake and the Valley.</em>
              </Reveal>
              <Reveal as="p" delay={100} className="mt-4 max-w-2xl text-lg text-ink-soft">
                A few recent closings that show how Stacey prices and markets homes across the Valley.
              </Reveal>
            </div>
            <Link href="/behind-the-deal" className="text-sm font-semibold tracking-[0.16em] text-forest-900 uppercase hover:text-gold-600">
              All closings →
            </Link>
          </div>
          <ul className="no-scrollbar mt-10 flex snap-x gap-6 overflow-x-auto pb-2">
            {featuredClosings.map((c) => (
              <li key={c.slug} className="w-72 shrink-0 snap-start">
                <Link href={`/behind-the-deal/${c.slug}`} className="group block">
                  <div className="arch-sm relative aspect-[4/5] overflow-hidden">
                    <Image src={c.image.src} alt={`${c.name} home sold by Stacey Leahy`} fill sizes="288px" className="object-cover transition-[scale] duration-700 group-hover:scale-105" />
                  </div>
                  <p className="eyebrow mt-4 text-gold-600">{closingLabel(c)}</p>
                  <p className="mt-1 font-display text-2xl text-forest-900 group-hover:text-gold-600">{c.name}</p>
                  <p className="text-ink-soft">{c.price}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Selling and buying + areas */}
      <section className="bg-sand py-28 sm:py-36">
        <div className="mx-auto grid max-w-[1440px] gap-20 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-14">
          <Reveal>
            <h2 className="font-display text-4xl leading-[1.05] text-forest-900 sm:text-5xl">
              Selling and buying <em className="text-gold-600">at the same time.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Moving to another home adds a second set of decisions. Stacey helps you sell your house before buying
              another, or coordinate both so you aren&apos;t carrying two mortgages or scrambling for a place to live. She
              plans the timing, the contingencies and your financing options around your goals.
            </p>
            <Link href="/buy" className="mt-6 inline-block text-sm font-semibold tracking-[0.16em] text-forest-900 uppercase hover:text-gold-600">
              Planning to buy too? See how Stacey helps buyers →
            </Link>
          </Reveal>
          <Reveal delay={150}>
            <h2 className="font-display text-4xl leading-[1.05] text-forest-900 sm:text-5xl">
              Selling a home in <em className="text-gold-600">the Valley.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Stacey is based in Studio City and sells across the San Fernando Valley. Each area has its own buyers,
              pricing and character, so your plan starts with the neighborhood.
            </p>
            <ul className="mt-6">
              {AREAS.map((a) => (
                <li key={a.name} className="border-b border-forest-900/15 py-5">
                  <Link href={a.href} className="font-display text-2xl text-forest-900 hover:text-gold-600">
                    {a.name} real estate →
                  </Link>
                  <p className="mt-1 text-ink-soft">{a.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Faq
        title={<>Frequently asked questions about <em className="text-gold-600">selling in Studio City.</em></>}
        items={FAQS}
        note="*Compass Concierge is subject to terms and eligibility."
      />

      <CtaBand />
    </>
  );
}
