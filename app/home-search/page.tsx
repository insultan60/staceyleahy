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
      {/* Slim band: room for the fixed header, then straight into the search */}
      <section className="bg-forest-900 text-ivory">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 pt-24 pb-5 sm:px-8 lg:px-10 lg:pt-32">
          <h1 className="font-display text-2xl sm:text-3xl">Homes for Sale in Studio City &amp; Los Angeles</h1>
          <p className="text-sm text-ivory/65">Filter, save your search, and Stacey can tour any home with you.</p>
        </div>
      </section>

      <HomeSearch active={idxActive} sold={idxSold} />

    </>
  );
}
