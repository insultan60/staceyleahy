import type { Metadata } from "next";
import HomeSearch from "@/components/HomeSearch";
import { idxActive, idxSold } from "@/components/IdxListings";

export const metadata: Metadata = {
  title: { absolute: "Studio City & Los Angeles Homes for Sale | Stacey Leahy" },
  description:
    "Search every home for sale on the MLS in Studio City, Sherman Oaks, Burbank, Toluca Lake and across Los Angeles. Filter by price, beds, baths and type with Stacey Leahy, Compass.",
  alternates: { canonical: "/home-search" },
};

export default function HomeSearchPage() {
  return (
    <>
      <section className="bg-forest-900 text-ivory">
        <div className="mx-auto max-w-[1600px] px-5 pt-32 pb-12 sm:px-8 lg:px-10 lg:pt-40">
          <p className="eyebrow text-gold-300">Home search</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2.4rem] leading-[1.08] sm:text-5xl lg:text-6xl">
            Real Estate &amp; Homes in Studio City &amp; Los Angeles
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-ivory/75">
            Search every home for sale on the MLS, including Studio City, Sherman Oaks, Burbank and the Valley. Filter by price,
            bedrooms, bathrooms and property type, then save your search to get new listings by email. Stacey can schedule a tour of
            any home you find.
          </p>
        </div>
      </section>

      <HomeSearch active={idxActive} sold={idxSold} />

    </>
  );
}
