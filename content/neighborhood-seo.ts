import type { FaqItem } from "@/components/Faq";

/** Extra SEO copy for neighborhood pages, keyed by slug. Only fill in verified facts. */
export type NeighborhoodSeo = {
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  heroLine: string;
  livingTitle: string;
  living: string[];
  glance: [string, string][];
  listingsTitle: string;
  listingsIntro: string;
  homeTypes: { title: string; text: string }[];
  aroundIntro: string;
  favoritesIntro: string;
  favorites: { column: string; items: { name: string; text: string }[] }[];
  agentTitle: string;
  agent: string;
  faqTitle: string;
  faqs: FaqItem[];
  nearby: { name: string; href: string }[];
};

export const NEIGHBORHOOD_SEO: Record<string, NeighborhoodSeo> = {
  "studio-city": {
    title: "Studio City Real Estate & Homes for Sale | Stacey Leahy",
    description:
      "Explore Studio City homes for sale, market trends and local favorites with Stacey Leahy, a Studio City real estate agent. Search listings today.",
    keywords: [
      "studio city real estate",
      "homes for sale in studio city ca",
      "studio city homes for sale",
      "studio city real estate agent",
      "real estate agents in studio city ca",
      "studio city realtor",
      "studio city condos for sale",
      "houses for sale in studio city ca",
      "studio city zip code",
    ],
    h1: "Studio City Real Estate & Homes for Sale",
    heroLine:
      "Explore homes for sale in Studio City, from Ventura Boulevard condos to hillside estates, with Stacey Leahy, a Studio City real estate agent based right on Ventura Place.",
    livingTitle: "Living in Studio City, California",
    living: [
      "Studio City is a neighborhood in the city of Los Angeles, tucked into the southeast San Fernando Valley just west of the Cahuenga Pass. It takes its name from the studio lot Mack Sennett opened in 1927, now Radford Studio Center, and the entertainment industry is still part of daily life here.",
      "People come for the mix: the shops and restaurants along Ventura Boulevard, the small-town feel of Tujunga Village, the Sunday farmers market, and trails in Fryman Canyon and Wilacre Park a short drive from home. The housing is just as varied, with condos and townhomes near the boulevard, single-family homes on the flats and estates in the hills.",
      "Whether you're buying your first place or selling a home you've owned for years, this guide covers what Studio City real estate looks like today.",
    ],
    glance: [
      ["City", "Los Angeles (San Fernando Valley), Los Angeles County"],
      ["Main ZIP code", "91604. Some Studio City addresses share 91602 and 91607. 91614 is a PO Box ZIP."],
      ["Area codes", "818 and 747"],
      ["Neighbors", "Toluca Lake, Universal City, Valley Village, Sherman Oaks and the Hollywood Hills"],
      ["Getting around", "Metro B Line Universal City/Studio City station nearby; Ventura Boulevard and Laurel Canyon Boulevard are the main corridors"],
      ["Home types", "Condos, townhomes, single-family homes and hillside estates"],
    ],
    listingsTitle: "Homes for Sale in Studio City, CA",
    listingsIntro:
      "Browse current Studio City homes for sale, updated throughout the day from the California Regional MLS. Whether you're looking at a condo off Ventura Boulevard, a single-family house on a quiet street or a view property in the hills, Stacey can set up a custom search and alert you the moment a match appears.",
    homeTypes: [
      { title: "Houses", text: "Single-family houses are the heart of Studio City's residential streets, from homes on the flats to larger properties near the hills." },
      { title: "Condos and townhomes", text: "Condos and townhomes near Ventura Boulevard and the main corridors give buyers a lower entry price and an easy walk to restaurants and shops." },
      { title: "Hillside homes", text: "In the hills above Ventura Boulevard and toward Mulholland, homes trade on views, lot size and privacy." },
    ],
    aroundIntro:
      "Studio City is a car-friendly neighborhood with pockets you can run errands in on foot. Ventura Boulevard and Laurel Canyon Boulevard are the main routes, Hollywood is just over the hill via Laurel Canyon or the Cahuenga Pass, and Universal, Warner Bros. and Disney studios are a few miles away. The Metro B Line's Universal City/Studio City station gives you a rail connection toward Hollywood and downtown Los Angeles.",
    favoritesIntro: "These are the places that make Studio City feel like a neighborhood.",
    favorites: [
      {
        column: "Dining and coffee",
        items: [
          { name: "Aroma Coffee & Tea Co.", text: "Tujunga Village coffee and all-day cafe at 4360 Tujunga Ave" },
          { name: "Pinz Bowling Center", text: "Bowling, plus the mid-century Kirkwood Room bar and restaurant, at 12655 Ventura Blvd" },
        ],
      },
      {
        column: "Outdoors and active",
        items: [
          { name: "Fryman Canyon Park", text: "The Rainforest Trail, a one-mile footpath with views over the Valley" },
          { name: "Wilacre Park", text: "A 128-acre mountain park with a trailhead for the Betty B. Dearing trail" },
          { name: "Weddington Golf & Tennis", text: "The neighborhood's golf and tennis club, formerly Studio City Golf and Tennis" },
        ],
      },
      {
        column: "Shops, culture and history",
        items: [
          { name: "Studio City Farmers Market", text: "Sundays on Ventura Place near Laurel Canyon and Radford" },
          { name: "Tujunga Village", text: "Independent shops, cafes and restaurants along Tujunga Avenue" },
          { name: "Radford Studio Center", text: "The studio lot that gave Studio City its name, formerly CBS Studio Center" },
          { name: "Campo de Cahuenga", text: "Historic landmark near the Cahuenga Pass" },
        ],
      },
    ],
    agentTitle: "Your Studio City Real Estate Agent",
    agent:
      "Stacey Leahy is a Compass real estate agent with her office on Ventura Place in the heart of Studio City. Before real estate, she worked as an accountant, a banker and a sales leader, and she brings that same discipline to pricing, negotiation and contracts. Buyers get a clear plan and honest numbers. Sellers get a pricing strategy and marketing built for this specific market.",
    faqTitle: "Frequently asked questions about Studio City real estate.",
    faqs: [
      { q: "What is the ZIP code for Studio City, CA?", a: "Studio City's main ZIP code is 91604. Parts of the neighborhood share 91602 and 91607, which also cover areas of North Hollywood, Toluca Lake and Valley Village, and 91614 is a PO Box ZIP. If you're searching for homes, confirm a property's ZIP by its street address." },
      { q: "Is Studio City in LA?", a: "Yes. Studio City is a neighborhood in the city of Los Angeles, in the southeast San Fernando Valley just west of the Cahuenga Pass. It sits over the hill from Hollywood and a few miles from Universal, Warner Bros. and Disney studios." },
      { q: "What types of homes are for sale in Studio City?", a: "Studio City has condos and townhomes, single-family houses and hillside estates. Use the listings above to browse what is on the market today, or ask Stacey to set up a custom search for the type of home you want." },
      { q: "How do I find a real estate agent in Studio City?", a: "Look for an agent who works the neighborhood daily, can show recent local sales and communicates clearly. Stacey Leahy is a Compass agent with an office on Ventura Place in Studio City. Book a call to talk through your plans and see whether she's the right fit." },
      { q: "Can I sell my house in Studio City with Stacey?", a: "Yes. Stacey handles pricing, preparation and marketing for Studio City sellers, and Compass Concierge can cover eligible home improvements until closing.* Start with a free home valuation on the Sell page." },
    ],
    nearby: [
      { name: "Toluca Lake", href: "/neighborhoods/toluca-lake" },
      { name: "Burbank", href: "/neighborhoods/burbank" },
    ],
  },
};
