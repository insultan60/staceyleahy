"use client";

import { useState } from "react";

export default function BookingFrame({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-[760px] w-full sm:h-[680px]">
      {!loaded && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 bg-white"
        >
          <span className="h-12 w-12 animate-spin rounded-full border-2 border-forest-900/15 border-t-gold-500" />
          <p className="text-[0.72rem] uppercase tracking-[0.28em] text-ink-soft">
            Loading Stacey&rsquo;s schedule&hellip;
          </p>
        </div>
      )}
      <iframe
        src={src}
        title="Book a consultation with Stacey Leahy"
        className={`block h-full w-full transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
