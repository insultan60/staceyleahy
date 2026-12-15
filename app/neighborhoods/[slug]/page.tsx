import IdxListings, { IdxDisclaimer, idxActive } from "@/components/IdxListings";
import { MLS_CITIES, mlsSearchUrl } from "@/lib/mls";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import ButtonLink from "@/components/ui/ButtonLink";
import { NEIGHBORHOOD_SEO } from "@/content/neighborhood-seo";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/ui/CountUp";
import ScoreRing from "@/components/ui/ScoreRing";
import { getNeighborhood, neighborhoods } from "@/content/site";

export function generateStaticParams() {
  return neighborhoods.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/neighborhoods/[slug]">): Promise<Metadata> {
  const n = getNeighborhood((await params).slug);
  if (!n) return {};
  const seo = NEIGHBORHOOD_SEO[n.slug];
  return seo
    ? { title: { absolute: seo.title }, description: seo.description, keywords: seo.keywords }
    : { title: n.name, description: n.tagline };
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function NeighborhoodPage({ params }: PageProps<"/neighborhoods/[slug]">) {
  const n = getNeighborhood((await params).slug);
  if (!n) notFound();
  const index = neighborhoods.indexOf(n);
  const next = neighborhoods[(index + 1) % neighborhoods.length];
  const seo = NEIGHBORHOOD_SEO[n.slug];
  const localListings = idxActive.filter((l) => l.city.toLowerCase() === n.name.toLowerCase());

  const categories = [...new Set(n.places.map((p) => p.category.split(" · ")[0]))];
  const families = n.withChildren && n.withoutChildren ? Math.round((n.withChildren / (n.withChildren + n.withoutChildren)) * 100) : null;
  const scores = [
    n.walkScore != null && { label: "Walk Score", score: n.walkScore, rating: n.walkRating },
    n.bikeScore != null && { label: "Bike Score", score: n.bikeScore, rating: n.bikeRating },
    n.transitScore != null && { label: "Transit Score", score: n.transitScore, rating: n.transitRating },
  ].filter(Boolean) as { label: string; score: number; rating: string }[];

  return (
    <>
      {/* Full-bleed opening */}
      <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-forest-950 text-ivory">
        <Image src={n.image.src} alt={`${n.name} homes`} fill priority sizes="100vw" className="ken-burns -z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_26_19/0.75)_0%,rgb(11_26_19/0.3)_35%,rgb(11_26_19/0.45)_60%,rgb(11_26_19/0.92)_100%)]" />
        <div className="mx-auto w-full max-w-[1440px] px-5 pt-40 pb-16 sm:px-8 lg:px-14 lg:pb-24">
          <nav aria-label="Breadcrumb" className="enter text-xs tracking-[0.18em] text-ivory/60 uppercase" style={d(100)}>
            <Link href="/" className="hover:text-gold-300">Home</Link>
            <span className="mx-2 text-gold-400">/</span>
            <Link href="/neighborhoods" className="hover:text-gold-300">Neighborhoods</Link>
            <span className="mx-2 text-gold-400">/</span>
            <span className="text-ivory/85">{n.name}</span>
          </nav>
          <p className="eyebrow enter mt-10 text-gold-300" style={d(200)}>
            The Neighborhood Edit · {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="enter mt-4 font-display text-6xl leading-[0.92] sm:text-8xl lg:text-[6.5rem]" style={d(300)}>
            {seo ? seo.h1 : n.name}
          </h1>
          <p className="enter mt-8 max-w-2xl text-lg leading-relaxed text-ivory/80 sm:text-xl" style={d(450)}>
            {seo ? seo.heroLine : n.tagline}
          </p>
          {seo && (
            <div className="enter mt-10 flex flex-wrap gap-4" style={d(550)}>
              <ButtonLink href="#on-the-market">See homes for sale</ButtonLink>
              <ButtonLink href="/book" variant="outline">
                Talk to Stacey
              </ButtonLink>
            </div>
          )}
        </div>
      </section>

      {/* Living here + at a glance */}
      {seo && (
        <section className="bg-ivory pt-24 sm:pt-32">
          <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20 lg:px-14">
            <Reveal>
              <h2 className="font-display text-4xl leading-[1.05] text-forest-900 sm:text-5xl">{seo.livingTitle}</h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
                {seo.living.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={150} className="self-start border border-forest-900/15 bg-sand p-8 sm:p-10">
              <h2 className="eyebrow border-b border-forest-900 pb-3 text-forest-900">{n.name} at a glance</h2>
              <dl>
                {seo.glance.map(([k, v]) => (
                  <div key={k} className="border-b border-forest-900/10 py-4">
                    <dt className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase">{k}</dt>
                    <dd className="mt-1 text-forest-900">{v}</dd>
                  </div>
                ))}
              </dl>
              <a href="#on-the-market" className="mt-6 inline-block text-sm font-semibold tracking-[0.16em] text-forest-900 uppercase hover:text-gold-600">
                Search all homes for sale in {n.name} →
              </a>
            </Reveal>
          </div>
        </section>
      )}

      {/* Key numbers */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal as="h2" className="font-display text-4xl text-forest-900 sm:text-5xl">
            {n.name} <em className="text-gold-600">by the numbers</em>
          </Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-px bg-forest-900/15 lg:grid-cols-4">
            {[
              n.population && { label: "Residents", node: <CountUp value={n.population} /> },
              n.medianAge && { label: "Median age", node: <CountUp value={n.medianAge} decimals={1} /> },
              n.avgIncome && { label: "Avg. individual income", node: <CountUp value={n.avgIncome} prefix="$" /> },
              families != null && { label: "Households with children", node: <CountUp value={families} suffix="%" /> },
            ]
              .filter(Boolean)
              .map((s, i) => {
                const stat = s as { label: string; node: React.ReactNode };
                return (
                  <Reveal key={stat.label} delay={i * 100} className="bg-ivory p-8 sm:p-10">
                    <dt className="eyebrow text-gold-600">{stat.label}</dt>
                    <dd className="mt-4 font-display text-4xl text-forest-900 sm:text-6xl">{stat.node}</dd>
                  </Reveal>
                );
              })}
          </dl>

          <div className="mt-20 grid gap-16 lg:grid-cols-2">
            <Bars title="Age" rows={n.ages} />
            <Bars title="Daily commute" rows={n.commute} />
          </div>
          <p className="mt-10 text-xs text-ink-soft/80">Source: U.S. Census Bureau, American Community Survey estimates.</p>
        </div>
      </section>

      {/* Getting around */}
      {scores.length > 0 && (
        <section className="bg-forest-900 py-24 text-ivory sm:py-32">
          <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-14">
            <div>
              <Reveal as="p" variant="fade" className="eyebrow text-gold-300">
                Getting around
              </Reveal>
              <Reveal as="h2" delay={100} className="mt-6 font-display text-5xl leading-[1.02] sm:text-6xl">
                Life on foot, <em className="text-gold-300">bike and train.</em>
              </Reveal>
              {seo && (
                <Reveal as="p" delay={200} className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/75">
                  {seo.aroundIntro}
                </Reveal>
              )}
            </div>
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
              {scores.map((s) => (
                <ScoreRing key={s.label} {...s} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Curated places (SEO pages) */}
      {seo && (
        <section className="bg-sand py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <Reveal as="h2" className="font-display text-5xl leading-none text-forest-900 sm:text-6xl">
              Local <em className="text-gold-600">favorites.</em>
            </Reveal>
            <Reveal as="p" delay={100} className="mt-6 max-w-2xl text-lg text-ink-soft">
              {seo.favoritesIntro}
            </Reveal>
            <div className="mt-14 grid gap-14 md:grid-cols-2 xl:grid-cols-3">
              {seo.favorites.map((col, ci) => (
                <Reveal key={col.column} delay={ci * 100}>
                  <h3 className="eyebrow border-b border-forest-900 pb-3 text-forest-900">{col.column}</h3>
                  <ul>
                    {col.items.map((p) => (
                      <li key={p.name} className="border-b border-forest-900/10 py-4">
                        <span className="font-display text-xl text-forest-900">{p.name}</span>
                        <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Places */}
      {!seo && n.places.length > 0 && (
        <section className="bg-sand py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <Reveal as="h2" className="font-display text-5xl leading-none text-forest-900 sm:text-6xl">
              Local <em className="text-gold-600">favorites.</em>
            </Reveal>
            <div className="mt-14 grid gap-14 md:grid-cols-2 xl:grid-cols-3">
              {categories.map((cat, ci) => (
                <Reveal key={cat} delay={ci * 100}>
                  <h3 className="eyebrow border-b border-forest-900 pb-3 text-forest-900">{cat}</h3>
                  <ul>
                    {n.places
                      .filter((p) => p.category.startsWith(cat))
                      .slice(0, 8)
                      .map((p) => (
                        <li key={p.name} className="flex items-baseline justify-between gap-4 border-b border-forest-900/10 py-3">
                          <span className="font-display text-xl text-forest-900">{p.name}</span>
                          <span className="shrink-0 text-sm text-ink-soft">
                            {p.rating ? <span className="text-gold-600">★ {p.rating}</span> : null}
                            {p.miles != null && <span className="ml-3">{p.miles} mi</span>}
                          </span>
                        </li>
                      ))}
                  </ul>
                </Reveal>
              ))}
            </div>
            <p className="mt-10 text-xs text-ink-soft/80">Ratings and distances from Yelp, as published on staceyleahyhomes.com.</p>
          </div>
        </section>
      )}

      {/* Homes here: live MLS search for this area, plus any of Stacey's own listings in it */}
      <section id="on-the-market" className="scroll-mt-24 bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          {seo && (
            <Reveal as="p" variant="fade" className="eyebrow text-gold-600">
              {seo.listingsTitle}
            </Reveal>
          )}
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <Reveal as="h2" className="font-display text-5xl leading-none text-forest-900 sm:text-6xl">
              On the market in <em className="text-gold-600">{n.name}.</em>
            </Reveal>
            <Link href="/buy#on-the-market" className="text-sm font-semibold tracking-[0.16em] text-forest-900 uppercase hover:text-gold-600">
              Search all areas →
            </Link>
          </div>
          {seo && <Reveal as="p" delay={100} className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">{seo.listingsIntro}</Reveal>}
          {localListings.length > 0 && (
            <div className="mt-12">
              <IdxListings items={localListings} />
            </div>
          )}
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <a
              href={mlsSearchUrl({ city: MLS_CITIES[n.name] ? n.name : undefined })}
              target="_blank"
              rel="noopener"
              className="shimmer bg-forest-900 px-8 py-4 text-sm font-semibold tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-forest-800"
            >
              {MLS_CITIES[n.name] ? `See every home for sale in ${n.name}` : "Search homes for sale"}
            </a>
            <p className="max-w-md text-sm text-ink-soft">Live listings from the California Regional MLS, updated throughout the day.</p>
          </div>
          {localListings.length > 0 && <IdxDisclaimer />}

          {seo && (
            <div className="mt-20">
              <Reveal as="h2" className="font-display text-4xl text-forest-900 sm:text-5xl">
                Types of homes in <em className="text-gold-600">{n.name}.</em>
              </Reveal>
              <div className="mt-10 grid gap-px bg-forest-900/15 md:grid-cols-3">
                {seo.homeTypes.map((t, i) => (
                  <Reveal key={t.title} delay={i * 100} className="bg-ivory p-8 sm:p-10">
                    <h3 className="font-display text-3xl text-forest-900">{t.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink-soft">{t.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Working with Stacey */}
      {seo && (
        <section className="bg-forest-900 py-24 text-ivory sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <Reveal as="p" variant="fade" className="eyebrow text-gold-300">
              Working with Stacey in {n.name}
            </Reveal>
            <Reveal as="h2" delay={100} className="mt-6 max-w-3xl font-display text-5xl leading-[1.02] sm:text-6xl">
              {seo.agentTitle}
            </Reveal>
            <Reveal as="p" delay={200} className="mt-8 max-w-3xl text-lg leading-relaxed text-ivory/75">
              {seo.agent}
            </Reveal>
            <div className="mt-12 grid gap-px bg-ivory/10 md:grid-cols-2">
              <Reveal className="bg-forest-900 p-8 sm:p-10">
                <h3 className="font-display text-3xl">Buying in {n.name}?</h3>
                <p className="mt-3 text-ivory/70">Get a custom search and new-listing alerts.</p>
                <div className="mt-6"><ButtonLink href="/buy">Start your search</ButtonLink></div>
              </Reveal>
              <Reveal delay={100} className="bg-forest-900 p-8 sm:p-10">
                <h3 className="font-display text-3xl">Selling in {n.name}?</h3>
                <p className="mt-3 text-ivory/70">Find out what your home is worth and how to sell it faster, for more.</p>
                <div className="mt-6"><ButtonLink href="/sell#valuation">What&apos;s my home worth?</ButtonLink></div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {seo && <Faq title={seo.faqTitle} items={seo.faqs} note="*Compass Concierge is subject to terms and eligibility." />}

      {/* Next neighborhood */}
      <Link href={`/neighborhoods/${next.slug}`} className="group relative isolate block overflow-hidden bg-forest-950 text-ivory">
        <Image src={next.image.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35 transition-[opacity,scale] duration-1000 group-hover:scale-105 group-hover:opacity-50" />
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-20 sm:px-8 lg:px-14">
          <div>
            <p className="eyebrow text-gold-300">Next neighborhood</p>
            <p className="mt-3 font-display text-5xl sm:text-7xl">{next.name}</p>
          </div>
          <span className="flex size-20 shrink-0 items-center justify-center rounded-full border border-gold-400 text-2xl transition-all group-hover:bg-gold-400 group-hover:text-forest-950">
            →
          </span>
        </div>
      </Link>
      {seo && (
        <nav aria-label="Nearby neighborhoods" className="bg-forest-950 pb-10 text-sm text-ivory/70">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            Nearby:{" "}
            {seo.nearby.map((x, i) => (
              <span key={x.href}>
                {i > 0 && " · "}
                <Link href={x.href} className="text-gold-300 hover:underline">{x.name} real estate</Link>
              </span>
            ))}
          </div>
        </nav>
      )}

      <CtaBand title={<>Thinking about <em className="text-gold-300">{n.name}?</em></>} />
    </>
  );
}

function Bars({ title, rows }: { title: string; rows: { label: string; value: number | null }[] }) {
  const max = Math.max(...rows.map((r) => r.value ?? 0), 1);
  return (
    <Reveal>
      <h3 className="eyebrow border-b border-forest-900 pb-3 text-forest-900">{title}</h3>
      <ul className="mt-6 space-y-4">
        {rows.map((r, i) => (
          <li key={r.label} className="grid grid-cols-[7rem_1fr_3.5rem] items-center gap-4 text-sm">
            <span className="text-ink-soft">{r.label.replace(" to ", "–").replace(" Minutes", " min")}</span>
            <span className="block h-2 bg-forest-900/10">
              <span className="block h-full" style={{ width: `${((r.value ?? 0) / max) * 100}%` }}>
                <Reveal as="span" variant="line" delay={i * 80} className="block h-full bg-gold-500" />
              </span>
            </span>
            <span className="text-right font-display text-xl text-forest-900">{r.value ?? "—"}%</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
