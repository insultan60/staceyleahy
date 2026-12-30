import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { blogPosts } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides from Stacey Leahy, a Compass agent in Studio City, on buying a home in Los Angeles: offers, condos, townhouses and what to check first.",
  alternates: { canonical: "https://www.staceyleahyhomes.com/blog" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function BlogPage() {
  return (
    <>
      <section className="bg-forest-900 text-ivory">
        <div className="mx-auto max-w-[1440px] px-5 pt-36 pb-14 sm:px-8 lg:px-14 lg:pt-44">
          <nav aria-label="Breadcrumb" className="enter text-xs tracking-[0.18em] text-ivory/55 uppercase" style={d(100)}>
            <Link href="/" className="hover:text-gold-300">Home</Link>
            <span className="mx-2 text-gold-400">/</span>
            <span className="text-ivory/85">Blog</span>
          </nav>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-b-2 border-gold-400 pb-8">
            <h1 className="enter font-display text-[3.6rem] leading-[0.85] sm:text-[6.5rem] xl:text-[8rem]" style={d(200)}>
              The <em className="text-gold-300">Blog</em>
            </h1>
            <p className="enter max-w-sm text-lg leading-relaxed text-ivory/70" style={d(350)}>
              Plain guides to buying a home in Los Angeles.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 md:grid-cols-2 lg:px-14">
          {blogPosts.map((p, i) => (
            <Reveal as="article" key={p.slug} delay={i * 150} className="group">
              <Link href={`/blog/${p.slug}`} className="block">
                {p.image && (
                  <div className="arch-sm relative aspect-[4/3] overflow-hidden">
                    <Image src={p.image.src} alt="" fill priority={i < 2} sizes="(min-width: 768px) 45vw, 100vw" className="object-cover transition-[scale] duration-1000 ease-out-soft group-hover:scale-[1.04]" />
                  </div>
                )}
                <p className="eyebrow mt-6 text-gold-600">
                  <time dateTime={p.iso}>{p.date}</time> · {p.minutes} min read
                </p>
                <h2 className="mt-3 font-display text-4xl leading-[1.08] text-forest-900 transition-colors group-hover:text-gold-600">{p.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title={<>Have a question <em className="text-gold-300">for Stacey?</em></>} />
    </>
  );
}
