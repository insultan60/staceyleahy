import idx from "@/content/idx.json";

/** Stacey's own listings from IDX Broker, refreshed on every deploy by scripts/fetch-idx.mjs. */
export type IdxListing = {
  id: string;
  address: string;
  city: string;
  zip: string;
  status: string;
  price: string;
  soldPrice: string;
  soldDate: string;
  beds: string;
  baths: string;
  sqft: string;
  type: string;
  remarks: string;
  url: string;
  /** Added by scripts/fetch-idx.mjs; missing in older snapshots. */
  lat?: number | null;
  lng?: number | null;
  photo?: string;
};

export const idxActive = idx.active as IdxListing[];
export const idxSold = idx.sold as IdxListing[];
export const idxUpdated = idx.updated;

const sqftFmt = new Intl.NumberFormat("en-US");
const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

/** Cards for IDX listings. Each opens Stacey's IDX listing page, which has the photos and full details. */
export default function IdxListings({ items }: { items: IdxListing[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((l) => {
        const sold = l.status === "Sold";
        return (
          <li key={l.id}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener"
              className="group flex h-full flex-col justify-between bg-ivory p-7 shadow-[0_0_0_1px_rgb(15_34_25/0.1)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_0_1px_var(--color-gold-500),0_24px_40px_-28px_rgb(15_34_25/0.5)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.16em] uppercase ${
                    sold ? "bg-gold-400/25 text-forest-900" : "bg-forest-900 text-gold-300"
                  }`}
                >
                  {sold && l.soldDate ? `Sold ${dateFmt.format(new Date(l.soldDate))}` : l.status}
                </span>
                <span className="text-xs text-ink-soft">MLS# {l.id}</span>
              </div>
              <div className="mt-10">
                <p className="font-display text-4xl text-forest-900">{sold ? l.soldPrice || l.price : l.price}</p>
                {sold && l.soldPrice && l.price && <p className="mt-1 text-xs text-ink-soft">Listed at {l.price}</p>}
                <p className="mt-3 font-display text-2xl leading-snug text-forest-900 transition-colors group-hover:text-gold-600">{l.address}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {l.city}, CA {l.zip}
                  {l.type && ` · ${l.type}`}
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-3 border-t border-forest-900/10 pt-5 text-center">
                {[
                  ["Beds", l.beds],
                  ["Baths", l.baths],
                  ["Sq. Ft.", l.sqft ? sqftFmt.format(Number(l.sqft)) : ""],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[0.68rem] tracking-[0.16em] text-ink-soft uppercase">{k}</dt>
                    <dd className="mt-1 font-display text-2xl text-forest-900">{v || "—"}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-forest-900 uppercase group-hover:text-gold-600">
                Photos &amp; details →
              </p>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** CRMLS display disclaimer for IDX data. */
export function IdxDisclaimer() {
  const updated = idxUpdated ? new Date(idxUpdated).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "";
  return (
    <p className="mt-10 text-xs leading-relaxed text-ink-soft/80">
      Listing data provided by California Regional MLS (CRMLS) through IDX Broker
      {updated && `, last updated ${updated}`}. Information is deemed reliable but not guaranteed and should be
      independently verified. Listings may be held by brokerages other than Compass.
    </p>
  );
}
