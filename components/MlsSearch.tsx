"use client";

import { useState } from "react";
import { IDX_LINKS, MLS_CITIES, PROPERTY_TYPES, mlsSearchUrl, type MlsQuery } from "@/lib/mls";

const PRICES = ["300000", "500000", "750000", "1000000", "1250000", "1500000", "2000000", "3000000", "5000000"];
const fmt = (v: string) => `$${Number(v) >= 1e6 ? `${Number(v) / 1e6}M` : `${Number(v) / 1e3}K`}`;

const field = "w-full border-b border-forest-900/30 bg-transparent py-2 pr-6 text-forest-900 focus:border-gold-500 focus:outline-none";

/** Search every home on the MLS; results open on Stacey's IDX search. */
export default function MlsSearch() {
  const [q, setQ] = useState<MlsQuery>({});
  const set = (k: keyof MlsQuery) => (e: React.ChangeEvent<HTMLSelectElement>) => setQ((s) => ({ ...s, [k]: e.target.value }));

  return (
    <div>
      <form
        action={mlsSearchUrl(q)}
        onSubmit={(e) => {
          e.preventDefault();
          window.open(mlsSearchUrl(q), "_blank", "noopener");
        }}
        className="grid gap-6 bg-ivory p-7 shadow-[0_0_0_1px_rgb(15_34_25/0.1)] sm:grid-cols-2 sm:p-9 lg:grid-cols-6 lg:items-end"
      >
        <label className="lg:col-span-2">
          <span className="eyebrow text-gold-600">Area</span>
          <select className={field} value={q.city ?? ""} onChange={set("city")}>
            <option value="">All areas</option>
            {Object.keys(MLS_CITIES).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="eyebrow text-gold-600">Min price</span>
          <select className={field} value={q.minPrice ?? ""} onChange={set("minPrice")}>
            <option value="">No min</option>
            {PRICES.map((p) => (
              <option key={p} value={p}>{fmt(p)}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="eyebrow text-gold-600">Max price</span>
          <select className={field} value={q.maxPrice ?? ""} onChange={set("maxPrice")}>
            <option value="">No max</option>
            {PRICES.map((p) => (
              <option key={p} value={p}>{fmt(p)}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="eyebrow text-gold-600">Beds</span>
          <select className={field} value={q.beds ?? ""} onChange={set("beds")}>
            <option value="">Any</option>
            {["1", "2", "3", "4", "5"].map((b) => (
              <option key={b} value={b}>{b}+</option>
            ))}
          </select>
        </label>
        <label>
          <span className="eyebrow text-gold-600">Type</span>
          <select className={field} value={q.type ?? ""} onChange={set("type")}>
            {Object.entries(PROPERTY_TYPES).map(([label, v]) => (
              <option key={v} value={v}>{label}</option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="shimmer bg-forest-900 px-8 py-4 text-sm font-semibold tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-forest-800 sm:col-span-2 lg:col-span-6"
        >
          Search all homes for sale
        </button>
      </form>

      <div className="mt-6 flex flex-wrap gap-2" aria-label="Popular areas">
        {["Studio City", "Sherman Oaks", "Burbank", "Toluca Lake", "North Hollywood", "Woodland Hills", "Valencia"].map((c) => (
          <a
            key={c}
            href={mlsSearchUrl({ city: c })}
            target="_blank"
            rel="noopener"
            className="border border-forest-900/20 px-4 py-2 text-sm text-forest-800 transition-colors hover:border-gold-500"
          >
            {c}
          </a>
        ))}
      </div>

      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <a href={IDX_LINKS.map} target="_blank" rel="noopener" className="link-underline text-forest-900">Map search →</a>
        <a href={IDX_LINKS.advanced} target="_blank" rel="noopener" className="link-underline text-forest-900">Advanced search →</a>
        <a href={IDX_LINKS.alerts} target="_blank" rel="noopener" className="link-underline text-forest-900">Get new-listing alerts →</a>
      </p>
    </div>
  );
}
