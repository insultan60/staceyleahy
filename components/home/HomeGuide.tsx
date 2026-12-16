import Link from "next/link";
import Reveal from "../Reveal";
import ButtonLink from "../ui/ButtonLink";
import Faq, { type FaqItem } from "../Faq";

const AREAS: { name: string; href?: string }[] = [
  { name: "Toluca Lake", href: "/neighborhoods/toluca-lake" },
  { name: "Burbank", href: "/neighborhoods/burbank" },
  { name: "Sherman Oaks" },
  { name: "Encino" },
  { name: "North Hollywood" },
  { name: "Hancock Park" },
  { name: "The Westside", href: "/neighborhoods/westside" },
  { name: "Santa Clarita / Valencia", href: "/neighborhoods/santa-clarita-valencia" },
];

const FAQS: FaqItem[] = [
  { q: "How do I choose a real estate agent in Studio City, CA?", a: "Look for someone who knows individual blocks, not just the zip code, who can show you how they set prices, and who answers quickly. Ask how often they tour new listings, how they decide on a list price, and for recent closings in your neighborhood. Stacey does all of this, and she'll show you the numbers." },
  { q: "What is the zip code for Studio City?", a: "Studio City's main zip code is 91604, and some Studio City addresses use 91602 and 91607. Stacey's Compass office is at 12001 Ventura Place, Studio City, CA 91604." },
  { q: "Is Studio City part of Los Angeles?", a: "Yes. Studio City is a neighborhood in the San Fernando Valley, within the City of Los Angeles." },
  { q: "Does Stacey help with Studio City condos as well as houses?", a: "Yes. She works with buyers and sellers of single-family homes, condos and townhomes in Studio City and nearby neighborhoods." },
  { q: "How does Stacey price a home for sale?", a: "As a certified Pricing Strategy Advisor, she combines recent comparable sales, current buyer demand and your timeline to recommend a list price and a plan. You'll see the reasoning, not just a number." },
  { q: "Does Stacey work outside Studio City?", a: "Yes. She serves Toluca Lake, Burbank, Sherman Oaks, Encino, North Hollywood, the Westside, Hancock Park and Santa Clarita / Valencia." },
];

/** Home page SEO block: buying, selling, areas served and FAQ. */
export default function HomeGuide() {
  return (
    <>
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] px-5 sm:px-8 lg:grid-cols-2 lg:px-14">
          <Reveal className="border-b border-forest-900/15 pb-12 lg:border-r lg:border-b-0 lg:pr-14 lg:pb-0">
            <p className="eyebrow text-gold-600">Buy</p>
            <h3 className="mt-4 font-display text-4xl text-forest-900 sm:text-5xl">Buying a home in Studio City</h3>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Studio City homes for sale can move quickly, and the best ones don&apos;t always look obvious online. Stacey
              helps you sort through homes for sale in Studio City, CA by what matters to you: commute, schools, lot,
              lifestyle and budget. She&apos;ll walk you through offers, inspections and negotiation so you can bid with
              confidence. Looking for something lower-maintenance? She also helps buyers find Studio City condos for sale.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/neighborhoods/studio-city#on-the-market">Search Studio City homes</ButtonLink>
              <ButtonLink href="/buy" variant="ghost">Talk to Stacey about buying</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={150} className="pt-12 lg:pt-0 lg:pl-14">
            <p className="eyebrow text-gold-600">Sell</p>
            <h3 className="mt-4 font-display text-4xl text-forest-900 sm:text-5xl">Selling your Studio City house</h3>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              If you&apos;re thinking, &ldquo;I need to sell my house in Los Angeles,&rdquo; start with the price. Overpricing
              costs you time, and underpricing costs you money. When you sell a house in Studio City with Stacey, you get a
              pricing strategy built on recent comparable sales, current demand and your own goals, plus a plan for prep,
              staging and marketing. Her Home Everything approach can also help with moving and staging, so the whole
              process feels like one conversation instead of five.
            </p>
            <div className="mt-8">
              <ButtonLink href="/sell">Book a pricing consultation</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-14">
          <Reveal>
            <p className="eyebrow text-gold-600">Areas served</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] text-forest-900 sm:text-5xl">
              Los Angeles real estate agent for <em className="text-gold-600">the Valley and beyond.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Studio City is home base, but Stacey&apos;s clients come from across the region. As a Los Angeles real estate
              agent with deep Valley roots, she also serves:
            </p>
          </Reveal>
          <Reveal delay={150}>
            <ul className="grid grid-cols-2 border-t border-forest-900/15">
              {AREAS.map((a) => (
                <li key={a.name} className="border-b border-forest-900/15 py-4 font-display text-2xl text-forest-900">
                  {a.href ? (
                    <Link href={a.href} className="hover:text-gold-600">
                      {a.name} →
                    </Link>
                  ) : (
                    a.name
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Faq title={<>Studio City real estate <em className="text-gold-600">FAQ.</em></>} items={FAQS} />
    </>
  );
}
