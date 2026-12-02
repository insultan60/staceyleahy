"use client";

import { useState } from "react";
import Reveal from "../Reveal";
import { testimonials } from "@/content/site";

/** Success stories: pick a client from the index, their words fill the page. */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  const gIndex = testimonials.findIndex((t) => t.source === "google");
  const go = (d: number) => setIndex((index + d + testimonials.length) % testimonials.length);

  return (
    <section aria-labelledby="stories-heading" className="relative overflow-hidden bg-forest-950 py-28 text-ivory sm:py-36">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 font-display text-[30rem] leading-none text-gold-500/[0.07] select-none"
      >
        &rdquo;
      </span>
      <div className="relative mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.42fr_1fr] lg:gap-20 lg:px-14">
        <div>
          <Reveal as="p" variant="fade" className="eyebrow flex items-center gap-4 text-gold-300">
            <span className="block h-px w-12 bg-gold-400" />
            Success Stories
          </Reveal>
          <h2 id="stories-heading" className="mt-6 font-display text-5xl leading-none sm:text-6xl">
            In their <em className="text-gold-300">words.</em>
          </h2>
          <ol className="mt-10 grid grid-cols-2 gap-x-6 border-t border-ivory/15 lg:grid-cols-1" role="tablist" aria-label="Clients">
            {testimonials.map((t, i) => (
              <li key={t.author} className="border-b border-ivory/15">
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  onClick={() => setIndex(i)}
                  className="group flex w-full items-center gap-4 py-4 text-left"
                >
                  <span className={`font-display text-lg transition-colors ${i === index ? "text-gold-300" : "text-ivory/35"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {t.source === "google" && <GoogleG className="size-3.5 shrink-0" />}
                  <span
                    className={`text-sm tracking-[0.18em] uppercase transition-all duration-500 ${
                      i === index ? "translate-x-2 text-ivory" : "text-ivory/55 group-hover:text-ivory/80"
                    }`}
                  >
                    {t.author}
                  </span>
                  <span className={`ml-auto h-px bg-gold-400 transition-[width] duration-500 ${i === index ? "w-8" : "w-0"}`} />
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="min-w-0">
        {/* Right-side toggles: jump to the Google review, or step through stories */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 pb-6">
          {gIndex >= 0 && (
            <button
              type="button"
              onClick={() => setIndex(gIndex)}
              aria-pressed={index === gIndex}
              className={`inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors sm:text-sm ${
                index === gIndex ? "border-gold-400 bg-ivory/10 text-ivory" : "border-ivory/20 text-ivory/70 hover:border-gold-400 hover:text-ivory"
              }`}
            >
              <GoogleG />
              <span className="tracking-[0.2em] text-gold-300" aria-hidden="true">★★★★★</span>
              5.0 on Google
            </button>
          )}
          <div className="flex items-center gap-3">
            <span className="font-display text-lg text-ivory/50 tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>
            {[
              [-1, "Previous story", "←"],
              [1, "Next story", "→"],
            ].map(([d, label, arrow]) => (
              <button
                key={label as string}
                type="button"
                onClick={() => go(d as number)}
                aria-label={label as string}
                className="flex size-11 items-center justify-center rounded-full border border-ivory/25 text-lg text-ivory/80 transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-forest-950"
              >
                {arrow}
              </button>
            ))}
          </div>
        </div>
        <figure className="flex min-h-[24rem] flex-col justify-center pt-8" aria-live="polite">
          {/* Review card styled like a Google Maps review */}
          <div key={index} className="enter rounded-2xl bg-white p-6 text-[#202124] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:p-8" style={{ fontFamily: "Roboto, Arial, sans-serif" }}>
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full text-xl font-medium text-white"
                style={{ background: ["#1a73e8", "#e8710a", "#188038", "#a142f4", "#d93025", "#12b5cb"][index % 6] }}
              >
                {current.author.replace(/[^A-Za-z]/g, "")[0]}
              </span>
              <figcaption className="min-w-0 flex-1">
                <p className="text-base font-medium">{current.author}</p>
                <p className="text-[13px] text-[#70757a]">{current.source === "google" ? "Google review" : "Client of Stacey Leahy"}</p>
              </figcaption>
              {current.source === "google" && <GoogleG className="size-7 shrink-0" />}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-lg tracking-[0.05em] text-[#fbbc04]" aria-label={`${current.rating ?? 5} out of 5 stars`}>★★★★★</span>
            </div>
            <blockquote className={`mt-3 leading-relaxed text-[#3c4043] ${current.quote.length > 500 ? "text-[15px] sm:text-base" : "text-base sm:text-lg"}`}>
              {current.quote}
            </blockquote>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e8eaed] pt-4 text-sm">
              <span className="text-[#70757a]">Stacey Leahy Homes · Compass</span>
              {current.source === "google" && current.url && (
                <a href={current.url} target="_blank" rel="noopener noreferrer" className="font-medium text-[#1a73e8] hover:underline">
                  View on Google →
                </a>
              )}
            </div>
          </div>
        </figure>
        </div>
      </div>
    </section>
  );
}

function GoogleG({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-label="Google" role="img">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
