import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import IdxListings, { IdxDisclaimer, idxActive, idxSold } from "@/components/IdxListings";
import MlsSearch from "@/components/MlsSearch";
import ButtonLink from "@/components/ui/ButtonLink";
import { images } from "@/content/site";
import Faq, { type FaqItem } from "@/components/Faq";

export const metadata: Metadata = {
  title: { absolute: "Buyer's Agent in Los Angeles & Studio City | Stacey Leahy" },
  description:
    "Stacey Leahy is a Compass buyer's agent in Studio City and the Valley. Get early access to Private Exclusives and offers built to win. Start your search.",
  keywords: ["buyer's agent Los Angeles", "buyers agent Studio City", "Compass private exclusives", "home buying process California"],
};

const STEPS = [
  ["A strategy conversation", "What you need, what you can live without, and how the market you're shopping in actually behaves. Stacey also helps you line up a pre-approval so you're ready to move the day the right home appears."],
  ["Access to private and public listings", "Compass Private Exclusives alongside everything on the MLS, so you see homes before the crowd does. Stacey sets up alerts tailored to your search so nothing slips past you."],
  ["Tour homes in person", "Stacey walks new listings every week. She'll tell you what the photos leave out, such as the street, the light and the condition behind the staging."],
  ["An offer built to win", "Priced with intent, written to win. See how Stacey approaches competitive offers below."],
  ["Keys, and everything after", "Movers, painters, landscapers: the Home Everything team stays on call after closing."],
];

const DOES = [
  ["Pricing you can trust", "She studies comparable sales and tells you what a home is really worth, so you don't overpay or lose a home by underbidding."],
  ["Access to the right homes", "You see Compass Private Exclusives and Coming Soon listings alongside everything on the MLS, often before the rest of the market does."],
  ["Negotiation that holds up under pressure", "Stacey is an accountant and banker by training, and she negotiates with the numbers in front of her and a clear head when the offers stack up."],
  ["Guidance all the way to closing", "She manages the contract, inspections, appraisal and escrow timeline, and explains each decision before you make it."],
];

const WIN = [
  ["Know the real value", "She reviews recent comparable sales so the offer is priced with intent: strong enough to compete, and no higher than the home is worth to you."],
  ["Get your financing ready", "A full lender pre-approval, or proof of funds for a cash purchase, tells the seller you can close. Stacey makes sure your documents are ready before you tour."],
  ["Make the terms easy for the seller", "A flexible closing date, a short rent-back after closing or clean, simple terms can matter as much as price. Stacey finds out what the seller needs and builds around it."],
  ["Choose your contingencies on purpose", "Inspection, appraisal and loan contingencies protect you, and giving them up can make an offer more competitive. Tools such as an escalation clause or an appraisal gap carry real risk. Stacey explains the trade-offs so you decide with the full picture."],
  ["Move fast and stay in contact", "She previews homes the week they list, writes offers quickly and keeps a direct line to the listing agent so your offer is read and understood."],
];

const COSTS = [
  ["Down payment", "Down payments can start as low as 3% to 3.5% on some loan programs, while larger loans in Los Angeles often call for 10% to 20% or more."],
  ["Closing costs", "Buyer closing costs in California typically include lender fees, title and escrow fees, prepaid taxes and insurance, and recording fees."],
  ["Inspections and appraisal", "Budget for a home inspection and any specialty inspections, such as roof, sewer or foundation."],
  ["Property tax and Mello-Roos", "California property tax is generally based on the purchase price, plus any local assessments, and some neighborhoods carry Mello-Roos charges. Stacey checks both before you offer."],
  ["Insurance", "Get an insurance quote early. Costs and availability can vary by location, particularly for hillside homes."],
];

const AREAS: [string, string, string][] = [
  ["Studio City", "Condos, houses and hillside homes a short drive from Ventura Boulevard, Tujunga Village and Fryman Canyon.", "/neighborhoods/studio-city"],
  ["Toluca Lake", "Quiet, leafy streets beside the studios, with Toluca Lake Village on Riverside Drive as its walkable main street.", "/neighborhoods/toluca-lake"],
  ["Burbank", "Its own city, with walkable Downtown Burbank and Magnolia Park, flatland neighborhoods and foothill homes in the Verdugos.", "/neighborhoods/burbank"],
];

const FAQS: FaqItem[] = [
  { q: "Do I need a buyer's agent?", a: "You aren't required to use one, but most buyers benefit from one. A buyer's agent prices offers using recent sales, finds homes you might miss, negotiates for you and manages the paperwork. In a competitive market like Los Angeles, that guidance can make the difference between winning a home and losing it." },
  { q: "How much does a buyer's agent cost?", a: "Buyer's agent compensation is negotiable and is set out in a written agreement before you work together. Stacey explains the agreement and the costs on your first call, so you know exactly what to expect." },
  { q: "What are Compass Private Exclusives?", a: "Compass Private Exclusives are homes marketed privately to Compass agents and their clients before, or instead of, a public listing. Buyers get an early look and often face less competition. Tell Stacey what you want and she'll flag matches." },
  { q: "How do I win a bidding war in Los Angeles?", a: "Win by combining a well-priced offer, strong financing, easy terms and a clear plan for contingencies. Stacey checks comparable sales, confirms your pre-approval, learns what the seller needs and writes the offer to match." },
  { q: "How much down payment do I need to buy a house in California?", a: "It depends on the loan. Some programs allow as little as 3% to 3.5% down, while larger loans in Los Angeles often require 10% to 20% or more. A lender can show which program fits your finances, and Stacey can introduce you." },
  { q: "Is now a good time to buy a house in Los Angeles?", a: "That depends on your finances, your timeline and the market for the type of home you want, not just the calendar. Stacey can show you recent sales and current listings in your price range so you can decide with real numbers." },
];

const EXCLUSIVE = [
  ["First look", "Access privately listed homes before the rest of the competition sees them."],
  ["Time to think", "Fewer bidding wars, so you can prepare the offer that makes the most sense for you."],
  ["Privacy", "Your search stays between you and your agent until you're ready."],
];

export default function BuyPage() {
  return (
    <>
      <PageHero
        eyebrow="Buy"
        crumbs={[{ label: "Buy" }]}
        title={
          <>
            <span className="block text-2xl sm:text-3xl">Buyer&rsquo;s agent in Los Angeles &amp; Studio City.</span>
            Find the home
            <br />
            <em className="text-gold-300">before the crowd.</em>
          </>
        }
        intro="In a market where sellers rule, the edge is access and preparation. Stacey brings both. Stacey Leahy is a Compass buyer's agent serving Studio City, Toluca Lake, Burbank, Sherman Oaks and the San Fernando Valley."
        image={images.buy}
        imageAlt="Modern single-family home with landscaped yard in Los Angeles"
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="#on-the-market">Browse homes</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Start a search with Stacey
          </ButtonLink>
        </div>
      </PageHero>

      {/* What a buyer's agent does */}
      <section className="bg-sand py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal as="h2" className="max-w-4xl font-display text-4xl leading-[1.05] text-forest-900 sm:text-6xl">
            What a buyer&rsquo;s agent <em className="text-gold-600">does for you.</em>
          </Reveal>
          <Reveal as="p" delay={100} className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            A buyer&rsquo;s agent represents your interests in the purchase, from the first search to the day you get your keys. In a market where good homes draw several offers, that means more than opening doors. Stacey does four jobs for her buyers.
          </Reveal>
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {DOES.map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 80} className="border-t border-forest-900/20 pt-6">
                <h3 className="font-display text-2xl text-forest-900">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="bg-ivory py-28 sm:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal as="p" variant="fade" className="eyebrow flex items-center gap-4 text-gold-600">
                <span className="block h-px w-12 bg-gold-500" />
                How buying with Stacey works
              </Reveal>
              <Reveal as="h2" delay={100} className="mt-6 font-display text-5xl leading-[1.02] text-forest-900 sm:text-6xl">
                Five steps, <em className="text-gold-600">one point of view.</em>
              </Reveal>
              <Reveal as="p" delay={150} className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
                Buying a home in California moves quickly and has many moving parts. This is how the home buying process works with Stacey, from the first conversation to the keys.
              </Reveal>
              <Reveal variant="wipe" delay={200} className="arch-sm relative mt-10 hidden aspect-[4/5] overflow-hidden lg:block">
                <Image src={images.interiorLiving.src} alt="Bright living room in a home for sale in the San Fernando Valley" fill sizes="34vw" className="object-cover" />
              </Reveal>
            </div>
            <ol>
              {STEPS.map(([title, body], i) => (
                <Reveal as="li" key={title} delay={i * 80} className="group grid grid-cols-[5rem_1fr] gap-6 border-b border-forest-900/15 py-10 first:pt-0 sm:grid-cols-[7rem_1fr]">
                  <span className="text-outline font-display text-7xl leading-none transition-colors duration-500 [--stroke:var(--color-gold-500)] group-hover:text-gold-400 sm:text-8xl">
                    {i + 1}
                  </span>
                  <div className="pt-2">
                    <h3 className="font-display text-3xl text-forest-900 sm:text-4xl">{title}</h3>
                    <p className="mt-3 max-w-lg text-lg leading-relaxed text-ink-soft">{body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Private Exclusives */}
      <section className="relative overflow-hidden bg-forest-900 py-28 text-ivory sm:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal as="p" variant="fade" className="eyebrow text-gold-300">
            Compass Private Exclusives
          </Reveal>
          <Reveal as="h2" delay={100} className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] sm:text-7xl">
            Some of the best homes are <em className="text-gold-300">never on Zillow.</em>
          </Reveal>
          <ul className="mt-16 grid gap-px bg-ivory/15 md:grid-cols-3">
            {EXCLUSIVE.map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 120} className="bg-forest-900 p-10 transition-colors duration-500 hover:bg-forest-800">
                <span className="font-display text-2xl text-gold-300">0{i + 1}</span>
                <h3 className="mt-8 font-display text-4xl">{title}</h3>
                <p className="mt-4 leading-relaxed text-ivory/70">{body}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal as="p" delay={200} className="mt-14 max-w-3xl text-lg leading-relaxed text-ivory/75">
            Not every home goes straight to the public market. Compass Private Exclusives are homes marketed privately to Compass agents and their clients before, or instead of, a public listing, and Coming Soon listings give buyers an early look before a home goes live on the MLS. Tell Stacey what you&rsquo;re looking for, and she&rsquo;ll let you know when a private or coming-soon home in Los Angeles or the Valley matches.
          </Reveal>
          <div className="mt-8">
            <ButtonLink href="/contact">Start a search with Stacey</ButtonLink>
          </div>
        </div>
      </section>

      {/* Winning offers */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal as="h2" className="max-w-4xl font-display text-4xl leading-[1.05] text-forest-900 sm:text-6xl">
            How to win a bidding war <em className="text-gold-600">in Los Angeles.</em>
          </Reveal>
          <Reveal as="p" delay={100} className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            When several buyers want the same home, the highest price doesn&rsquo;t always win. These are the five things Stacey focuses on when she builds an offer for a home with multiple offers.
          </Reveal>
          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {WIN.map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 70} className="border-t border-forest-900/20 pt-6">
                <span className="font-display text-xl text-gold-600">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl text-forest-900">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Search the MLS + Stacey's own listings (IDX Broker, CRMLS) */}
      <section id="on-the-market" className="scroll-mt-24 bg-sand py-28 sm:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Reveal as="p" variant="fade" className="eyebrow text-gold-600">
                Every home on the MLS
              </Reveal>
              <Reveal as="h2" delay={100} className="mt-4 font-display text-6xl leading-none text-forest-900 sm:text-7xl">
                Search <em className="text-gold-600">homes.</em>
              </Reveal>
            </div>
            <Reveal as="p" delay={150} className="max-w-md text-ink-soft">
              Search current homes for sale across the San Fernando Valley and Los Angeles, with live listings from the California Regional MLS. Found one you like? Ask Stacey for a private tour.
            </Reveal>
          </div>
          <div className="mt-12">
            <MlsSearch />
          </div>

          <div className="mt-24">
            <h3 className="font-display text-4xl text-forest-900 sm:text-5xl">
              Stacey&rsquo;s <em className="text-gold-600">listings.</em>
            </h3>
            <div className="mt-8">
              {idxActive.length > 0 ? (
                <IdxListings items={idxActive} />
              ) : (
                <p className="max-w-2xl text-ink-soft">
                  Stacey has no homes on the market at the moment. Her next listing will appear here, or{" "}
                  <Link href="/contact" className="text-forest-900 underline decoration-gold-500 underline-offset-4">
                    ask her about homes coming soon
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>

          {idxSold.length > 0 && (
            <div className="mt-24">
              <h3 className="font-display text-4xl text-forest-900 sm:text-5xl">
                Recently <em className="text-gold-600">sold.</em>
              </h3>
              <div className="mt-8">
                <IdxListings items={idxSold} />
              </div>
            </div>
          )}
          <IdxDisclaimer />
        </div>
      </section>

      {/* Costs */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal as="h2" className="max-w-4xl font-display text-4xl leading-[1.05] text-forest-900 sm:text-6xl">
            What it costs to buy a home <em className="text-gold-600">in Los Angeles.</em>
          </Reveal>
          <Reveal as="p" delay={100} className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            Beyond the purchase price, Los Angeles buyers should plan for several upfront costs. Stacey walks through your numbers before you make an offer, so there are no surprises at closing.
          </Reveal>
          <dl className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {COSTS.map(([title, body], i) => (
              <Reveal key={title} delay={i * 70} className="border-t border-forest-900/20 pt-6">
                <dt className="font-display text-2xl text-forest-900">{title}</dt>
                <dd className="mt-3 leading-relaxed text-ink-soft">{body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="bg-sand py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal as="h2" className="max-w-4xl font-display text-4xl leading-[1.05] text-forest-900 sm:text-6xl">
            Buying a home in Studio City, <em className="text-gold-600">Toluca Lake and Burbank.</em>
          </Reveal>
          <Reveal as="p" delay={100} className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            Stacey works across the San Fernando Valley. Each area has its own mix of homes, prices and character, so your search starts with the neighborhood.
          </Reveal>
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {AREAS.map(([name, text, href], i) => (
              <Reveal as="li" key={name} delay={i * 80} className="border-t border-forest-900/20 pt-6">
                <h3 className="font-display text-3xl text-forest-900">{name}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{text}</p>
                <Link href={href} className="mt-4 inline-block text-forest-900 underline decoration-gold-500 underline-offset-4">
                  Buy a home in {name}
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Faq title="Frequently asked questions about buying a home in Los Angeles." items={FAQS} />

      <CtaBand title={<>Tell Stacey what <em className="text-gold-300">home means to you.</em></>} />
    </>
  );
}
