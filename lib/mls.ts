/**
 * Full-MLS search on Stacey's IDX Broker hosted search
 * (staceyleahyhomes.idxbroker.com, CRMLS idxID e025).
 *
 * The API only returns Stacey's own listings, so searching every home for sale
 * goes through IDX's results page, which covers the whole MLS and captures
 * sign-ups as Stacey's leads. Parameters were checked against the live results
 * page (it prints "N Listings"):
 *   pt          property type: 1 Residential, 2 Condo/Townhome (CRMLS: in 1), 7 Land, 10 Income
 *   ccz=city&city[]=<cityID>   cityIDs from GET mls/cities/e025
 *   lp / hp     min / max price;  bd / tb  min beds / baths
 *   srt=newest
 */
export const IDX_HOST = "https://staceyleahyhomes.idxbroker.com";
const RESULTS = `${IDX_HOST}/idx/results/listings`;

/** Stacey's areas, with their CRMLS city IDs (checked against mls/cities/e025). */
export const MLS_CITIES: Record<string, string> = {
  "Studio City": "45062",
  "Sherman Oaks": "42653",
  "North Hollywood": "33375",
  Burbank: "6332",
  "Toluca Lake": "46605",
  "Woodland Hills": "52545",
  Glendale: "18136",
  Pasadena: "35668",
  "Los Angeles": "27253",
  "West Hollywood": "50890",
  "Beverly Hills": "3944",
  "Santa Monica": "41483",
  "Granada Hills": "18637",
  Sylmar: "45629",
  Valencia: "48591",
  "Stevenson Ranch": "44680",
  "Canyon Country": "7157",
  "Agua Dulce": "353",
};

export const PROPERTY_TYPES: Record<string, string> = {
  "Homes & condos": "1",
  "Income property": "10",
  Land: "7",
};

export type MlsQuery = { city?: string; minPrice?: string; maxPrice?: string; beds?: string; baths?: string; type?: string };

/** allAreas: with no city picked, limit results to all of Stacey's areas instead of the whole MLS. */
export function mlsSearchUrl(q: MlsQuery = {}, allAreas = false): string {
  const p = new URLSearchParams({ idxID: "e025", pt: q.type || "1" });
  const cityId = q.city ? MLS_CITIES[q.city] : undefined;
  if (cityId) {
    p.set("ccz", "city");
    p.append("city[]", cityId);
  } else if (allAreas) {
    p.set("ccz", "city");
    for (const id of Object.values(MLS_CITIES)) p.append("city[]", id);
  }
  if (q.minPrice) p.set("lp", q.minPrice);
  if (q.maxPrice) p.set("hp", q.maxPrice);
  if (q.beds) p.set("bd", q.beds);
  if (q.baths) p.set("tb", q.baths);
  p.set("srt", "newest");
  return `${RESULTS}?${p.toString()}`;
}

export const IDX_LINKS = {
  /** Opens on Studio City homes, newest first. */
  map: `${IDX_HOST}/idx/map/mapsearch?idxID=e025&pt=1&ccz=city&city[]=${MLS_CITIES["Studio City"]}&srt=newest`,
  advanced: `${IDX_HOST}/idx/search/advanced`,
  alerts: `${IDX_HOST}/idx/search/emailupdatesignup`,
};
