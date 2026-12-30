"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { IDX_LINKS, MLS_CITIES, PROPERTY_TYPES, mlsSearchUrl, type MlsQuery } from "@/lib/mls";
import type { IdxListing } from "@/components/IdxListings";

const HomeSearchMap = dynamic(() => import("./HomeSearchMap"), { ssr: false });

/**
 * Custom home search, modelled on andrewlibertyhomes.com/home-search:
 * filter bar, list/map, cards of Stacey's own IDX listings (refreshed each
 * deploy by scripts/fetch-idx.mjs), and "Search the full MLS", which carries
 * the same filters to her IDX Broker search covering every listing.
 */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const PRICES = ["300000", "500000", "750000", "1000000", "1250000", "1500000", "2000000", "3000000", "5000000"];
const fmt = (v: string) => `$${Number(v) >= 1e6 ? `${Number(v) / 1e6}M` : `${Number(v) / 1e3}K`}`;
const num = (s: string) => Number(String(s).replace(/[^0-9.]/g, "")) || 0;
const CITIES = Object.keys(MLS_CITIES);
const sqftFmt = new Intl.NumberFormat("en-US");
const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

type Status = "all" | "active" | "sold";
type Sort = "newest" | "high" | "low";
type Pill = "status" | "price" | "type" | "beds" | "baths" | "sort" | null;

const priceOf = (l: IdxListing) => num(l.status === "Sold" ? l.soldPrice || l.price : l.price);
function typeKey(l: IdxListing) {
  const t = l.type.toLowerCase();
  if (/land|lot/.test(t)) return "7";
  if (/income|duplex|triplex|fourplex|multi/.test(t)) return "10";
  return "1";
}

function Caret({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

const pillBase = "flex h-11 items-center gap-2 rounded-full border px-4 text-[0.92rem] whitespace-nowrap transition-colors";
const pillCls = (set: boolean, open: boolean) =>
  `${pillBase} ${set ? "border-gold-500 bg-gold-400/20 text-forest-900" : open ? "border-forest-900 text-forest-900" : "border-forest-900/20 text-forest-800 hover:border-forest-900/45"}`;
const optCls = (on: boolean) =>
  `rounded-full border px-3.5 py-2 text-sm whitespace-nowrap transition-colors ${on ? "border-forest-900 bg-forest-900 text-ivory" : "border-forest-900/20 text-forest-800 hover:border-gold-500"}`;
const panel = "absolute top-[calc(100%+8px)] left-0 z-20 rounded-2xl bg-white p-4 shadow-[0_18px_40px_-18px_rgb(15_34_25/0.45)] ring-1 ring-forest-900/10";

export default function HomeSearch({ active, sold }: { active: IdxListing[]; sold: IdxListing[] }) {
  const [q, setQ] = useState<MlsQuery>({});
  const [status, setStatus] = useState<Status>("all");
  const [sort, setSort] = useState<Sort>("newest");
  const [text, setText] = useState("");
  const [suggest, setSuggest] = useState(false);
  const [open, setOpen] = useState<Pill>(null);
  const [view, setView] = useState<"list" | "map">("list");
  const [hovered, setHovered] = useState<string | null>(null);
  const [broken, setBroken] = useState<Set<string>>(new Set());
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (!barRef.current?.contains(e.target as Node)) (setOpen(null), setSuggest(false));
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setSuggest(false));
    document.addEventListener("mousedown", click);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", click);
      document.removeEventListener("keydown", key);
    };
  }, []);

  const results = useMemo(() => {
    const pool = status === "active" ? active : status === "sold" ? sold : [...active, ...sold];
    const out = pool.filter((l) => {
      const p = priceOf(l);
      if (q.city && l.city.toLowerCase() !== q.city.toLowerCase()) return false;
      if (q.minPrice && p < num(q.minPrice)) return false;
      if (q.maxPrice && p > num(q.maxPrice)) return false;
      if (q.beds && num(l.beds) < num(q.beds)) return false;
      if (q.baths && num(l.baths) < num(q.baths)) return false;
      if (q.type && typeKey(l) !== q.type) return false;
      return true;
    });
    return out.sort((a, b) =>
      sort === "high" ? priceOf(b) - priceOf(a) : sort === "low" ? priceOf(a) - priceOf(b) : (b.soldDate || "9").localeCompare(a.soldDate || "9"),
    );
  }, [active, sold, status, q, sort]);

  // Until a visitor picks a filter, the full MLS search opens on Studio City, newest first
  const untouched = !Object.values(q).some(Boolean);
  const mlsUrl = useMemo(() => mlsSearchUrl(untouched ? { city: "Studio City" } : q, true), [q, untouched]);
  const set = (k: keyof MlsQuery, v: string | undefined) => setQ((s) => ({ ...s, [k]: v || undefined }));
  const matches = text ? CITIES.filter((c) => c.toLowerCase().includes(text.toLowerCase())) : CITIES;
  const pickCity = (c: string | undefined) => (set("city", c), setText(c ?? ""), setSuggest(false));
  const toggle = (p: Pill) => setOpen((o) => (o === p ? null : p));
  const count = Object.values(q).filter(Boolean).length + (status !== "all" ? 1 : 0);
  const clear = () => (setQ({}), setText(""), setStatus("all"));

  const priceLabel = q.minPrice || q.maxPrice ? `${q.minPrice ? fmt(q.minPrice) : "Any"} – ${q.maxPrice ? fmt(q.maxPrice) : "Any"}` : "Price";
  const typeLabel = q.type ? Object.entries(PROPERTY_TYPES).find(([, v]) => v === q.type)?.[0] ?? "Type" : "Type";
  const statusLabel = { all: "Status", active: "For sale", sold: "Sold" }[status];
  const sortLabel = { newest: "Newest", high: "Price: high to low", low: "Price: low to high" }[sort];
  const place = q.city ?? "Stacey's areas";
  const mlsPlace = untouched ? "Studio City" : place;

  return (
    <>
      {/* ── Filter bar ── */}
      <div ref={barRef} className="sticky top-[72px] z-30 border-b border-forest-900/10 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-2.5 px-5 py-4 sm:px-8 lg:px-10">
          <div className="relative w-full sm:w-72">
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-soft" aria-hidden="true">
              <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M13.5 13.5L18 18" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <input
              value={text}
              onChange={(e) => (setText(e.target.value), setSuggest(true), !e.target.value && set("city", undefined))}
              onFocus={() => setSuggest(true)}
              onKeyDown={(e) => e.key === "Enter" && matches[0] && pickCity(matches[0])}
              placeholder="City or neighborhood…"
              aria-label="City or neighborhood"
              className="h-11 w-full rounded-full border border-forest-900/20 bg-white/60 pr-4 pl-11 text-[0.95rem] text-forest-900 placeholder:text-ink-soft/70 focus:border-gold-500 focus:outline-none"
            />
            {suggest && (
              <ul className="absolute inset-x-0 top-[calc(100%+6px)] z-20 max-h-72 overflow-auto rounded-2xl bg-white py-2 shadow-[0_18px_40px_-18px_rgb(15_34_25/0.45)] ring-1 ring-forest-900/10">
                <li>
                  <button type="button" onClick={() => pickCity(undefined)} className="w-full px-4 py-2 text-left text-sm text-ink-soft hover:bg-sand">All areas</button>
                </li>
                {matches.map((c) => (
                  <li key={c}>
                    <button type="button" onClick={() => pickCity(c)} className="w-full px-4 py-2 text-left text-sm text-forest-900 hover:bg-sand">{c}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative">
            <button type="button" className={pillCls(status !== "all", open === "status")} onClick={() => toggle("status")} aria-expanded={open === "status"}>
              {statusLabel} <Caret open={open === "status"} />
            </button>
            {open === "status" && (
              <div className={`${panel} flex gap-2`}>
                {(["all", "active", "sold"] as const).map((s) => (
                  <button key={s} type="button" className={optCls(status === s)} onClick={() => (setStatus(s), setOpen(null))}>
                    {{ all: "All", active: "For sale", sold: "Sold" }[s]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button type="button" className={pillCls(!!(q.minPrice || q.maxPrice), open === "price")} onClick={() => toggle("price")} aria-expanded={open === "price"}>
              {priceLabel} <Caret open={open === "price"} />
            </button>
            {open === "price" && (
              <div className={`${panel} grid w-72 grid-cols-2 gap-3 p-5`}>
                {(["minPrice", "maxPrice"] as const).map((k) => (
                  <label key={k} className="text-xs tracking-[0.14em] text-ink-soft uppercase">
                    {k === "minPrice" ? "Min" : "Max"}
                    <select value={q[k] ?? ""} onChange={(e) => set(k, e.target.value)} className="mt-1.5 w-full rounded-lg border border-forest-900/20 bg-transparent px-2 py-2 text-sm tracking-normal text-forest-900 normal-case">
                      <option value="">{k === "minPrice" ? "No min" : "No max"}</option>
                      {PRICES.map((p) => (
                        <option key={p} value={p}>{fmt(p)}</option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button type="button" className={pillCls(!!q.type, open === "type")} onClick={() => toggle("type")} aria-expanded={open === "type"}>
              {typeLabel} <Caret open={open === "type"} />
            </button>
            {open === "type" && (
              <div className={`${panel} flex w-60 flex-col gap-2`}>
                <button type="button" className={optCls(!q.type)} onClick={() => (set("type", undefined), setOpen(null))}>Any type</button>
                {Object.entries(PROPERTY_TYPES).map(([label, v]) => (
                  <button key={v} type="button" className={optCls(q.type === v)} onClick={() => (set("type", v), setOpen(null))}>{label}</button>
                ))}
              </div>
            )}
          </div>

          {(["beds", "baths"] as const).map((k) => (
            <div key={k} className="relative">
              <button type="button" className={pillCls(!!q[k], open === k)} onClick={() => toggle(k)} aria-expanded={open === k}>
                {q[k] ? `${q[k]}+ ${k}` : k === "beds" ? "Beds" : "Baths"} <Caret open={open === k} />
              </button>
              {open === k && (
                <div className={`${panel} flex gap-2`}>
                  {["", "1", "2", "3", "4", "5"].map((n) => (
                    <button key={n} type="button" className={optCls((q[k] ?? "") === n)} onClick={() => (set(k, n), setOpen(null))}>{n ? `${n}+` : "Any"}</button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {count > 0 && (
            <button type="button" onClick={clear} className="px-2 text-sm text-ink-soft underline underline-offset-4 hover:text-forest-900">Clear ({count})</button>
          )}

          <div className="ml-auto flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-full border border-forest-900/15 bg-sand/60 p-1 lg:hidden" role="group" aria-label="View">
              {(["list", "map"] as const).map((v) => (
                <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v}
                  className={`rounded-full px-4 py-1.5 text-sm capitalize transition ${view === v ? "bg-white text-forest-900 shadow-[0_1px_4px_rgb(15_34_25/0.15)]" : "text-ink-soft hover:text-forest-900"}`}>
                  {v}
                </button>
              ))}
            </div>
            <a href={mlsUrl} target="_blank" rel="noopener" className={`${pillBase} border-forest-900/20 text-forest-800 hover:border-gold-500`}>
              Search the full MLS
            </a>
            <a href={IDX_LINKS.alerts} target="_blank" rel="noopener" className="flex h-11 items-center gap-2 rounded-full bg-forest-900 px-5 text-[0.92rem] font-medium whitespace-nowrap text-ivory transition-colors hover:bg-forest-800">
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
                <path d="M4 2h8v12l-4-3-4 3z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              Save search
            </a>
          </div>
        </div>
      </div>

      {/* ── Results + map ── */}
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className={`px-5 py-10 sm:px-8 lg:px-10 ${view === "map" ? "hidden lg:block" : ""}`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="text-sm text-ink-soft">
              {results.length} {results.length === 1 ? "result" : "results"} · Stacey&rsquo;s listings in {place}
            </p>
            <div className="relative" ref={null}>
              <button type="button" className={pillCls(false, open === "sort")} onClick={() => toggle("sort")} aria-expanded={open === "sort"}>
                {sortLabel} <Caret open={open === "sort"} />
              </button>
              {open === "sort" && (
                <div className={`${panel} right-0 left-auto flex w-56 flex-col gap-2`}>
                  {(["newest", "high", "low"] as const).map((s) => (
                    <button key={s} type="button" className={optCls(sort === s)} onClick={() => (setSort(s), setOpen(null))}>
                      {{ newest: "Newest", high: "Price: high to low", low: "Price: low to high" }[s]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {active.length === 0 && status !== "sold" && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-forest-900 p-6 text-ivory sm:p-7">
              <div className="max-w-lg">
                <p className="font-display text-2xl">No homes for sale from Stacey right now</p>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                  Her recent sales are below. To see every home for sale in {mlsPlace}, run this search across the full MLS.
                </p>
              </div>
              <a href={mlsUrl} target="_blank" rel="noopener" className="btn-gold px-6 py-3.5 text-sm font-semibold tracking-[0.14em] whitespace-nowrap uppercase">
                Search the full MLS →
              </a>
            </div>
          )}

          {results.length > 0 ? (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2">
              {results.map((l) => {
                const isSold = l.status === "Sold";
                return (
                  <li key={l.id} onMouseEnter={() => setHovered(l.id)} onMouseLeave={() => setHovered(null)}>
                    <a href={l.url} target="_blank" rel="noopener" className="group block overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgb(15_34_25/0.1)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_0_1px_var(--color-gold-500),0_24px_40px_-28px_rgb(15_34_25/0.5)]">
                      <div className="relative aspect-[4/3] overflow-hidden bg-forest-800">
                        {l.photo && !broken.has(l.id) ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={`${BASE}/api/photo?url=${encodeURIComponent(l.photo)}`} alt={l.address} loading="lazy" onError={() => setBroken((b) => new Set(b).add(l.id))} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        ) : (
                          <div className="flex size-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_30%_20%,var(--color-forest-700),var(--color-forest-950))] text-gold-300">
                            <span className="font-display text-3xl">{l.city}</span>
                            <span className="text-[0.68rem] tracking-[0.2em] text-ivory/60 uppercase">View photos</span>
                          </div>
                        )}
                        <span className={`absolute top-4 left-4 rounded-full px-3 py-1 text-[0.68rem] font-semibold tracking-[0.16em] uppercase ${isSold ? "bg-ivory text-forest-900" : "bg-forest-900 text-gold-300"}`}>
                          {isSold && l.soldDate ? `Sold ${dateFmt.format(new Date(l.soldDate))}` : l.status}
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="font-display text-3xl text-forest-900">{isSold ? l.soldPrice || l.price : l.price}</p>
                        <p className="mt-2 text-sm text-ink-soft">
                          {[l.beds && `${l.beds} bd`, l.baths && `${l.baths} ba`, l.sqft && `${sqftFmt.format(Number(l.sqft))} sq ft`].filter(Boolean).join(" · ")}
                        </p>
                        <p className="mt-2 font-medium text-forest-900 transition-colors group-hover:text-gold-600">{l.address}</p>
                        <p className="text-sm text-ink-soft">{l.city}, CA {l.zip}</p>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-forest-900/20 p-10 text-center">
              <p className="font-display text-2xl text-forest-900">None of Stacey&rsquo;s listings match these filters</p>
              <p className="mt-2 text-sm text-ink-soft">The full MLS has many more. Run the same search across every active listing in {mlsPlace}.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={mlsUrl} target="_blank" rel="noopener" className="btn-gold px-6 py-3.5 text-sm font-semibold tracking-[0.14em] uppercase">Search the full MLS</a>
                <button type="button" onClick={clear} className="border border-forest-900/30 px-6 py-3.5 text-sm font-semibold tracking-[0.14em] text-forest-900 uppercase hover:border-gold-500">Clear filters</button>
              </div>
            </div>
          )}

          <p className="mt-10 text-xs leading-relaxed text-ink-soft/80">
            Listing data provided by California Regional MLS (CRMLS) through IDX Broker. Information is deemed reliable but not guaranteed and should be
            independently verified.
          </p>
        </div>

        <div className={`relative h-[calc(100svh-150px)] lg:sticky lg:top-[150px] ${view === "list" ? "hidden lg:block" : ""}`}>
          <HomeSearchMap items={results} hovered={hovered} />
          {!results.some((l) => l.lat != null) && (
            <p className="pointer-events-none absolute inset-x-6 bottom-6 z-[500] rounded-xl bg-white/95 px-4 py-3 text-xs text-ink-soft shadow">
              Price pins appear here once listing locations are pulled from the MLS on the next deploy.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
