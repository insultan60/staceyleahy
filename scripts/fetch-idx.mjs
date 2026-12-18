#!/usr/bin/env node
/**
 * Pulls Stacey's own listings from IDX Broker (CRMLS, idxID e025) into
 * content/idx.json at build time.
 *
 * The site is a static export, so there is no server to hide an API key
 * behind. Fetching here, in the build, means IDX_BROKER_ACCESS_KEY only ever
 * lives in .env (local) or the GitHub Actions secret (deploy) and never
 * reaches the browser.
 *
 * With no key set, the script keeps the committed content/idx.json as is, so
 * a build without the secret still works.
 *
 * Photos are not copied: the MLS photo host refuses requests from anywhere but
 * IDX's own pages, so each card links to Stacey's IDX listing page instead.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT = path.join(root, "content", "idx.json");
const API = "https://api.idxbroker.com";

function readKey() {
  if (process.env.IDX_BROKER_ACCESS_KEY) return process.env.IDX_BROKER_ACCESS_KEY.trim();
  const envFile = path.join(root, ".env");
  if (!existsSync(envFile)) return "";
  const line = readFileSync(envFile, "utf8").split(/\r?\n/).find((l) => l.startsWith("IDX_BROKER_ACCESS_KEY="));
  return line ? line.slice(line.indexOf("=") + 1).trim().replace(/^["']|["']$/g, "") : "";
}

async function get(key, apiPath) {
  const res = await fetch(`${API}/${apiPath}`, { headers: { accesskey: key, outputtype: "json" } });
  if (res.status === 204) return null; // IDX: valid request, no results
  if (!res.ok) throw new Error(`IDX ${apiPath}: HTTP ${res.status}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

/** Feeds come back as {data: [...] | {id: row}, next} pages, or as a bare list/object. */
async function getAll(key, apiPath) {
  const rows = [];
  let next = apiPath;
  for (let page = 0; next && page < 20; page++) {
    const body = await get(key, next);
    if (!body) break;
    const data = body.data ?? body;
    rows.push(...(Array.isArray(data) ? data : Object.values(data)).filter((r) => r && typeof r === "object"));
    next = body.next ? String(body.next).replace(`${API}/`, "") : null;
  }
  return rows;
}

const num = (v) => Number(String(v ?? "").replace(/[^0-9.]/g, "")) || 0;
const money = (n) => (n ? `$${Math.round(n).toLocaleString("en-US")}` : "");

function map(r) {
  const status = (r.idxStatus || r.propStatus || "").toLowerCase();
  return {
    id: r.listingID,
    address: r.address || [r.streetNumber, r.streetDirection, r.streetName].filter(Boolean).join(" "),
    city: r.cityName || "",
    zip: r.zipcode || "",
    status: status === "sold" ? "Sold" : status === "pending" ? "Pending" : r.propStatus || "For Sale",
    price: money(num(r.listingPrice ?? r.price)),
    soldPrice: money(num(r.soldPrice)),
    soldDate: r.soldDate ? String(r.soldDate).slice(0, 10) : "",
    beds: String(r.bedrooms ?? ""),
    baths: String(r.totalBaths ?? ""),
    sqft: num(r.sqFt) ? String(num(r.sqFt)) : "",
    type: r.propSubType || r.idxPropType || "",
    remarks: (r.remarksConcat || "").slice(0, 280),
    url: r.fullDetailsURL || "",
    lat: num(r.latitude) ? Number(r.latitude) : null,
    lng: r.longitude && Number(r.longitude) ? Number(r.longitude) : null,
    // Raw MLS photo URL; the site serves it through /api/photo (the CDN refuses hotlinks).
    photo: (r.image && (r.image["0"]?.url || r.image[0]?.url)) || "",
  };
}

/** Leases put the monthly rent in the price field; they are not shown. */
const isLease = (r) => /lease/i.test(r.propType || r.idxPropType || "");

const key = readKey();
if (!key) {
  console.log("[fetch-idx] IDX_BROKER_ACCESS_KEY not set, keeping the committed content/idx.json");
  process.exit(0);
}

try {
  const [active, sold] = await Promise.all([getAll(key, "clients/featured"), getAll(key, "clients/soldpending")]);
  const out = {
    updated: new Date().toISOString(),
    active: active.filter((r) => !isLease(r)).map(map),
    sold: sold
      .filter((r) => !isLease(r))
      .map(map)
      .sort((a, b) => (b.soldDate || "").localeCompare(a.soldDate || "")),
  };
  writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`[fetch-idx] ${out.active.length} active, ${out.sold.length} sold/pending -> content/idx.json`);
} catch (err) {
  // Never fail the deploy over IDX being down: the last committed snapshot is still shown.
  console.warn(`[fetch-idx] ${err.message}; keeping the existing content/idx.json`);
}
