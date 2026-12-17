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
  burbank: {
    title: "Burbank Homes for Sale & Real Estate | Stacey Leahy",
    description:
      "Search Burbank homes for sale and explore the neighborhood with Stacey Leahy, a Burbank real estate agent with Compass. Book a call today.",
    keywords: [
      "burbank homes for sale",
      "homes for sale in burbank ca",
      "houses for sale in burbank ca",
      "burbank houses for sale",
      "burbank real estate",
      "burbank ca real estate",
      "real estate agents in burbank ca",
      "burbank realtor",
      "burbank condos for sale",
      "burbank townhomes for sale",
      "burbank zip code",
    ],
    h1: "Burbank Homes for Sale & Real Estate",
    heroLine:
      "Explore homes for sale in Burbank, from foothill neighborhoods to walkable Downtown Burbank and Magnolia Park, with Stacey Leahy, a Burbank real estate agent based nearby in Studio City.",
    livingTitle: "Living in Burbank, California",
    living: [
      "Burbank is a city in the southeastern San Fernando Valley, about 12 miles northwest of downtown Los Angeles, with its own city government. It's known around the world as the home of Warner Bros. and Disney, and the entertainment industry is part of daily life here.",
      "The city has two distinct sides: the foothills of the Verdugo Mountains and the flatland neighborhoods below. Downtown Burbank along San Fernando Boulevard and the shops of Magnolia Park are among its most walkable areas, and Hollywood Burbank Airport and the Burbank Unified School District are part of the picture for many buyers.",
      "Whether you're looking for a first home, a move closer to the studios or a place to sell, this guide covers what Burbank real estate looks like today.",
    ],
    glance: [
      ["City", "Burbank, Los Angeles County (its own city, in the southeastern San Fernando Valley)"],
      ["Population", "About 107,000 (2020 Census base 107,332)"],
      ["ZIP codes", "91501, 91502, 91504, 91505 and 91506 are the main residential ZIPs. 91503, 91507, 91508 and 91510 are PO Box ZIPs."],
      ["Area codes", "818 and 747"],
      ["Areas within the city", "Burbank Center, Magnolia Park, the Media District, Rancho, Riverside Rancho, El Miradero and the Verdugo Mountains foothills"],
      ["Neighbors", "Glendale, Toluca Lake and North Hollywood"],
      ["Schools", "Burbank Unified School District"],
      ["Airport", "Hollywood Burbank Airport"],
    ],
    listingsTitle: "Homes for Sale in Burbank, CA",
    listingsIntro:
      "Browse current Burbank homes for sale, updated throughout the day from the California Regional MLS. Whether you're looking at a condo near Downtown Burbank, a single-family house in a flatland neighborhood or a foothill home with views, Stacey can set up a custom search and alert you the moment a match appears.",
    homeTypes: [
      { title: "Houses", text: "Single-family houses fill many of Burbank's residential streets, from the flatland neighborhoods to larger properties near the hills." },
      { title: "Condos and townhomes", text: "Condos and townhomes near Downtown Burbank, Magnolia Park and the Media District give buyers a lower entry price and an easy walk to restaurants and shops." },
      { title: "Foothill homes", text: "In the foothills of the Verdugo Mountains, including El Miradero, homes trade on views, lot size and privacy." },
    ],
    aroundIntro:
      "Burbank is one of the more walkable cities in the Valley, especially Downtown Burbank along San Fernando Boulevard and the Magnolia Park district. Walk Score's ZIP-level scores for Burbank range from 57 to 80, with 91502 the most walkable. Hollywood Burbank Airport sits near where the 5 and 170 freeways meet, and downtown Los Angeles is about 12 miles away.",
    favoritesIntro: "These are the places that make Burbank feel like a hometown and not just a studio town.",
    favorites: [
      {
        column: "Dining and coffee",
        items: [
          { name: "Porto's Bakery", text: "One of Burbank's best-known local institutions" },
          { name: "Downtown Burbank", text: "A tree-lined district of restaurants and cafes along San Fernando Boulevard" },
        ],
      },
      {
        column: "Shops, culture and history",
        items: [
          { name: "Magnolia Park", text: "Vintage and sustainable boutiques along Magnolia Boulevard" },
          { name: "Burbank Farmers Market", text: "Saturday mornings at 101 N Glenoaks Blvd, rain or shine" },
          { name: "Warner Bros. Studio Tour Hollywood", text: "A behind-the-scenes tour of the studio's home since 1928, at 3400 Warner Blvd" },
        ],
      },
      {
        column: "Outdoors and active",
        items: [
          { name: "Johnny Carson Park", text: "Picnic area, playground, performance stage and a creek" },
          { name: "Brace Canyon Park", text: "Trails, with leashed dogs welcome" },
          { name: "Verdugo Mountains foothills", text: "Hiking and views above the city" },
        ],
      },
    ],
    agentTitle: "Your Burbank Real Estate Agent",
    agent:
      "If you're looking for a real estate agent in Burbank, CA, Stacey Leahy is a Compass agent based nearby in Studio City who helps buyers and sellers across Burbank. Before real estate, she worked as an accountant, a banker and a sales leader, and she brings that same discipline to pricing, negotiation and contracts. Buyers get a clear plan and honest numbers. Sellers get a pricing strategy and marketing built for this specific market.",
    faqTitle: "Frequently asked questions about Burbank real estate.",
    faqs: [
      { q: "What is the ZIP code for Burbank, CA?", a: "Burbank has five main residential ZIP codes: 91501, 91502, 91504, 91505 and 91506. Others, such as 91503, 91507, 91508 and 91510, are PO Box ZIPs, and a few serve specific organizations. Which one applies depends on the street address, so confirm a property's ZIP before you search." },
      { q: "Is Burbank in LA?", a: "Burbank is in Los Angeles County but is its own city, with its own city government, in the southeastern San Fernando Valley about 12 miles northwest of downtown Los Angeles. It sits next to Glendale, Toluca Lake and North Hollywood, and many residents commute across the county." },
      { q: "What types of homes are for sale in Burbank?", a: "Burbank has single-family houses, condos and townhomes, and foothill homes in the Verdugo Mountains. Browse the listings above to see what's on the market today, or ask Stacey to set up a custom search for the type of home you want." },
      { q: "How do I find a real estate agent in Burbank?", a: "Look for an agent who knows the area, can show recent local sales and communicates clearly. Stacey Leahy is a Compass agent based nearby in Studio City who helps buyers and sellers across Burbank. Book a call to talk through your plans and see whether she's the right fit." },
      { q: "Can I sell my house in Burbank with Stacey?", a: "Yes. Stacey handles pricing, preparation and marketing for Burbank sellers, and Compass Concierge can cover eligible home improvements until closing.* Start with a free home valuation on the Sell page." },
    ],
    nearby: [
      { name: "Studio City", href: "/neighborhoods/studio-city" },
      { name: "Toluca Lake", href: "/neighborhoods/toluca-lake" },
    ],
  },
  "toluca-lake": {
    title: "Toluca Lake Homes for Sale & Real Estate | Stacey Leahy",
    description:
      "Search Toluca Lake homes for sale and explore the neighborhood with Stacey Leahy, a Studio City Compass agent. Book a call today.",
    keywords: [
      "toluca lake homes for sale",
      "homes for sale in toluca lake ca",
      "toluca lake houses for sale",
      "houses for sale in toluca lake ca",
      "toluca lake real estate",
      "toluca lake ca real estate",
      "toluca lake zip code",
      "toluca lake condos for sale",
      "toluca lake townhomes for sale",
      "toluca lake realtor",
    ],
    h1: "Toluca Lake Homes for Sale & Real Estate",
    heroLine:
      "A leafy, walkable Valley neighborhood beside the studios. See what's for sale in Toluca Lake, then talk to Stacey about what fits.",
    livingTitle: "Where Is Toluca Lake?",
    living: [
      "Toluca Lake is a neighborhood in the San Fernando Valley, about 12 miles northwest of downtown Los Angeles. It was developed in 1923 as the Valley's first bedroom community, and part of it spills across the border into Burbank. Today it's known for quiet residential streets, the shops and restaurants along Riverside Drive, and an easy drive to the studios.",
      "Toluca Lake sits in the southeastern San Fernando Valley, near Studio City, North Hollywood and Burbank. Most of the neighborhood is in the City of Los Angeles and part of it is in Burbank, so a Toluca Lake address can fall in either city. Mail can go to Toluca Lake, CA 91602 or Los Angeles, CA 91602.",
      "Toluca Lake real estate runs from single-family homes to condos and townhomes. Stacey Leahy is a Compass agent based in nearby Studio City, and she helps buyers and sellers across the neighborhood.",
    ],
    glance: [
      ["City", "Mostly the City of Los Angeles, with part in the City of Burbank"],
      ["Main ZIP code", "91602, shared with parts of Studio City and North Hollywood. 91610 is a PO Box ZIP at the Riverside Drive post office."],
      ["Neighbors", "Studio City, North Hollywood and Burbank"],
      ["Main street", "Toluca Lake Village, along Riverside Drive"],
      ["Walkability", "Neighborhood Walk Score of 72 (Very Walkable); individual addresses vary"],
      ["Home types", "Single-family homes, condos and townhomes, plus a small number of lakefront and luxury properties"],
    ],
    listingsTitle: "Homes for Sale in Toluca Lake, CA",
    listingsIntro:
      "Browse every Toluca Lake home for sale below. Listings come from the California Regional MLS and update throughout the day. Toluca Lake houses for sale don't come up often, so timing matters. Tell Stacey what you're looking for and she'll set up alerts, so you hear about new listings the day they appear.",
    homeTypes: [
      { title: "Single-family homes", text: "Quiet residential streets of single-family homes make up most of Toluca Lake." },
      { title: "Lakefront and luxury homes", text: "The neighborhood takes its name from a private lake, fed by the Los Angeles River and maintained by neighboring property owners." },
      { title: "Condos and townhomes", text: "Condos and townhomes can offer an easier way in to a walkable location near Riverside Drive." },
    ],
    aroundIntro:
      "Greater Toluca Lake has a neighborhood Walk Score of 72, which Walk Score rates Very Walkable. Individual addresses vary, from the 60s on some residential streets to the 80s near Moorpark Street. Parts of the neighborhood are a 12 to 15 minute walk from the Metro B Line's Universal/Studio City station, and Metro buses run along Cahuenga Boulevard.",
    favoritesIntro:
      "Toluca Lake Village, along Riverside Drive, is the neighborhood's main street, with shops, restaurants and everyday errands within a short walk of many homes.",
    favorites: [
      {
        column: "Shops and errands",
        items: [{ name: "Toluca Lake Village", text: "Shops, restaurants and everyday errands along Riverside Drive" }],
      },
      {
        column: "Landmarks",
        items: [{ name: "Lakeside Golf Club", text: "A long-standing neighborhood landmark beside the lake" }],
      },
    ],
    agentTitle: "Work with a Toluca Lake Real Estate Agent",
    agent:
      "If you're looking for a real estate agent in Toluca Lake, Stacey Leahy is a Compass agent based in nearby Studio City who works with buyers and sellers across the neighborhood. Before real estate, she worked as an accountant, a banker and a sales leader, and she brings that same discipline to pricing, negotiation and contracts.",
    faqTitle: "Toluca Lake real estate FAQ.",
    faqs: [
      { q: "Where is Toluca Lake?", a: "Toluca Lake is a neighborhood in the San Fernando Valley, about 12 miles northwest of downtown Los Angeles. It sits near Studio City, North Hollywood and Burbank, close to the major studios. Riverside Drive is its main shopping street, and the neighborhood has its own post office and ZIP code." },
      { q: "Is Toluca Lake in Burbank or Los Angeles?", a: "Both. Most of Toluca Lake is in the City of Los Angeles, and part of it is in the City of Burbank. Which city a home falls in affects its school district and city services, so check the address with Stacey before you make an offer." },
      { q: "What ZIP code is Toluca Lake?", a: "Toluca Lake's main ZIP code is 91602, which also covers parts of Studio City and North Hollywood. ZIP 91610 is a post office box ZIP at the Riverside Drive post office. ZIP codes don't follow neighborhood lines exactly, so check a specific address." },
      { q: "What types of homes are for sale in Toluca Lake?", a: "Toluca Lake has single-family homes, condos and townhomes, plus a small number of lakefront and luxury properties. Search the live listings above to see what's available today, or ask Stacey to set up alerts for the type of home you want." },
      { q: "What is it like to live near Toluca Lake Village?", a: "Many residents can walk to shops, restaurants and errands along Riverside Drive. Walk Score rates the neighborhood Very Walkable, though it varies by street, and the studios and the Metro B Line are a short trip away." },
    ],
    nearby: [
      { name: "Studio City", href: "/neighborhoods/studio-city" },
      { name: "Burbank", href: "/neighborhoods/burbank" },
    ],
  },
  westside: {
    title: "Westside Homes for Sale & West LA Real Estate | Stacey Leahy",
    description:
      "Search Westside homes for sale across West LA, Westwood, Brentwood and Century City with Stacey Leahy of Compass. Book a call today.",
    keywords: [
      "westside homes for sale",
      "west los angeles homes for sale",
      "houses for sale west los angeles",
      "west la homes for sale",
      "westside real estate",
      "west la real estate",
      "westwood homes for sale",
      "century city condos for sale",
      "cheviot hills homes for sale",
      "mar vista homes for sale",
      "west la realtor",
    ],
    h1: "Westside Homes for Sale & West LA Real Estate",
    heroLine:
      "From Westwood Village to Century City and Cheviot Hills, the Westside has a neighborhood for most ways of living. See what's for sale, then talk to Stacey about what fits.",
    livingTitle: "What Is the Westside of Los Angeles?",
    living: [
      "The Westside isn't one neighborhood. It's a region of western Los Angeles, and it covers places as different as the high-rise condos of Century City, the college-town streets of Westwood and the quiet single-family blocks of Cheviot Hills.",
      "The Westside has no official boundary. It's generally the part of Los Angeles south of the Santa Monica Mountains and west of Hollywood and Mid-Wilshire, and different sources draw the line in different places.",
      "The Westside also isn't the same as West LA. West Los Angeles is one neighborhood inside the larger Westside region, and it takes in areas such as Sawtelle, Rancho Park, Cheviot Hills and Century City. Other well-known Westside neighborhoods include Westwood, Brentwood, Bel Air, Mar Vista and Palms.",
    ],
    glance: [
      ["90024", "Westwood, including Westwood Village and the area around UCLA"],
      ["90025", "Parts of West LA, Sawtelle, Brentwood, Century City and Westwood"],
      ["90049", "Brentwood and Bel Air, plus part of Westwood"],
      ["90064", "Cheviot Hills, Rancho Park, Palms, Mar Vista and Sunset Park, plus parts of Century City and Sawtelle"],
      ["Note", "ZIP boundaries don't match neighborhood boundaries, so check the address of any home you're considering."],
    ],
    listingsTitle: "Homes for Sale on the Westside",
    listingsIntro:
      "Browse Westside homes for sale below. Listings come from the California Regional MLS and update throughout the day. Tell Stacey what you're looking for and she'll set up alerts, so you see new listings the day they appear.",
    homeTypes: [
      { title: "Westwood", text: "The neighborhood around UCLA. Westwood Village is its walkable center, Wilshire Boulevard is lined with condo towers, and the streets north and south of it are residential." },
      { title: "Century City", text: "A compact business and shopping district with Westfield Century City at its center, best known for high-rise condos, many of them full-service buildings." },
      { title: "Cheviot Hills and Rancho Park", text: "Quiet neighborhoods of mostly single-family homes next to the Rancho Park Golf Course and the Cheviot Hills Recreation Center." },
      { title: "Sawtelle", text: "A historic Japanese American neighborhood. Sawtelle Boulevard is one of the city's best-known food streets." },
      { title: "Mar Vista and Palms", text: "Closer to Culver City and Santa Monica, with single-family homes mixed with condos and townhomes." },
      { title: "Brentwood and Bel Air", text: "The leafy, hillside end of the Westside, with larger homes and some of the highest prices in Los Angeles." },
    ],
    aroundIntro:
      "Walkability varies across the Westside. ZIP 90024, which covers Westwood, has a Walk Score of 69, and the Village at its center is the most walkable part. Sawtelle and Westwood are the easiest areas to live in on foot, and most Westside residents still drive for longer trips.",
    favoritesIntro: "The Westside has more to do than most of Los Angeles, and much of it is close together.",
    favorites: [
      {
        column: "Westwood",
        items: [
          { name: "Westwood Village", text: "More than 100 restaurants, coffeehouses and shops around UCLA" },
          { name: "Hammer Museum", text: "Art museum in Westwood Village" },
          { name: "Geffen Playhouse", text: "Theater in Westwood Village" },
        ],
      },
      {
        column: "Food and shopping",
        items: [
          { name: "Sawtelle Boulevard", text: "One of the city's best-known food streets" },
          { name: "Westfield Century City", text: "Shopping and dining in Century City" },
        ],
      },
      {
        column: "Outdoors",
        items: [
          { name: "Rancho Park Golf Course", text: "Public golf course beside Cheviot Hills" },
          { name: "Cheviot Hills Recreation Center", text: "Parks and recreation in Cheviot Hills" },
        ],
      },
    ],
    agentTitle: "Work with a Westside Real Estate Agent",
    agent:
      "If you're looking for a real estate agent on the Westside, Stacey Leahy is a Compass agent based in Studio City who works with buyers and sellers across West LA, Westwood, Century City and nearby neighborhoods. Before real estate, she worked as an accountant, a banker and a sales leader, and she brings that same discipline to pricing, negotiation and contracts.",
    faqTitle: "Westside real estate FAQ.",
    faqs: [
      { q: "What is considered the Westside of Los Angeles?", a: "The Westside has no official boundary, so sources draw it differently. It's generally the part of Los Angeles south of the Santa Monica Mountains and west of Hollywood, and it includes neighborhoods such as Westwood, Brentwood, Bel Air, Century City and West LA. Some definitions also include Santa Monica, Culver City and Beverly Hills." },
      { q: "Is West LA the same as the Westside?", a: "No. West LA is one neighborhood inside the larger Westside region, and it takes in areas like Sawtelle, Rancho Park and Cheviot Hills. People often use the two names loosely, so when you search for homes, check the specific neighborhood and address, not just the label." },
      { q: "What are the best neighborhoods on the Westside?", a: "It depends on what you want. Westwood and Sawtelle are the most walkable. Cheviot Hills and Rancho Park suit buyers who want quiet residential streets. Century City is the choice for high-rise condo living, and Brentwood and Bel Air offer larger hillside homes." },
      { q: "What ZIP codes are on the Westside?", a: "The main Westside ZIP codes are 90024 (Westwood), 90025 (West LA and Sawtelle), 90049 (Brentwood and Bel Air) and 90064 (Cheviot Hills, Rancho Park and Palms). ZIP codes cross neighborhood lines, so check each address." },
      { q: "What kinds of homes are for sale on the Westside?", a: "The Westside has single-family homes, condos, townhomes and luxury estates. Century City and Westwood have many high-rise condos, while neighborhoods like Cheviot Hills and Rancho Park are mostly single-family. Search the live listings above to see what's available today." },
    ],
    nearby: [
      { name: "Studio City", href: "/neighborhoods/studio-city" },
      { name: "Burbank", href: "/neighborhoods/burbank" },
      { name: "Toluca Lake", href: "/neighborhoods/toluca-lake" },
    ],
  },
  "santa-clarita-valencia": {
    title: "Santa Clarita & Valencia Homes for Sale | Stacey Leahy",
    description:
      "Search Santa Clarita and Valencia homes for sale, compare Valencia, Saugus, Newhall and Canyon Country, and talk to Stacey Leahy of Compass.",
    keywords: [
      "santa clarita homes for sale",
      "homes for sale in santa clarita ca",
      "houses for sale in santa clarita ca",
      "santa clarita real estate",
      "valencia homes for sale",
      "homes for sale in valencia ca",
      "valencia real estate",
      "valencia condos for sale",
      "saugus homes for sale",
      "canyon country homes for sale",
      "newhall homes for sale",
      "santa clarita condos for sale",
      "santa clarita townhomes for sale",
      "santa clarita zip code",
      "santa clarita realtor",
    ],
    h1: "Santa Clarita & Valencia Homes for Sale",
    heroLine:
      "Four communities, one city. See what's for sale across Santa Clarita and Valencia, then talk to Stacey about which one fits.",
    livingTitle: "Santa Clarita and Valencia, explained",
    living: [
      "Santa Clarita is a city north of Los Angeles with about 221,000 residents. It's made up of four communities that keep their own identities: Valencia, Saugus, Newhall and Canyon Country. Valencia is the best known, a master-planned community with parks, paths and the Valencia Town Center. So when you search for Valencia homes for sale, you're searching part of Santa Clarita.",
      "Valencia sits in the middle of the city and was planned from the start as a community, known for its parks and the paths that connect them, shopping at Valencia Town Center and Six Flags Magic Mountain. Saugus is an established community with a mix of home styles and the historic Saugus Train Station. Newhall is the oldest community and was the first permanent town in the Santa Clarita Valley. Canyon Country is on the east side, along the Santa Clara River, with mountains to the north and south.",
      "This page covers the whole city. Stacey Leahy is a Compass agent based in Studio City, and she helps buyers and sellers in Santa Clarita and Valencia.",
    ],
    glance: [
      ["City", "Santa Clarita, the third-largest city in Los Angeles County (about 221,000 residents)"],
      ["Communities", "Valencia, Saugus, Newhall and Canyon Country, which joined to form the city in 1987"],
      ["Valencia", "Master-planned, with parks, paths and shopping. ZIP codes 91354 and 91355."],
      ["Saugus", "Established, with a mix of home styles. Mainly ZIP 91350."],
      ["Newhall", "The oldest part of the city, with a historic downtown. Mainly ZIP 91321."],
      ["Canyon Country", "The eastern side, near the mountains. ZIP codes 91351 and 91387."],
      ["Schools", "William S. Hart Union High School District, with the Newhall, Saugus, Sulphur Springs and Castaic elementary districts"],
      ["Getting around", "Mostly a driving city (average Walk Score 35), served by the Metrolink Antelope Valley Line"],
    ],
    listingsTitle: "Homes for Sale in Santa Clarita, CA",
    listingsIntro:
      "Browse Santa Clarita homes for sale below. Listings come from the California Regional MLS and update throughout the day. Tell Stacey what you're looking for and she'll set up alerts, so you see new listings the day they appear.",
    homeTypes: [
      { title: "Valencia homes", text: "Valencia homes for sale include single-family houses, condos and townhomes. Valencia spans two ZIP codes, 91354 and 91355, and some parts lie outside the city limits in unincorporated Los Angeles County, so check the address of any home you're considering." },
      { title: "Condos and townhomes", text: "Condos and townhomes are found across Santa Clarita. Townhomes give you more space than a condo, often with shared amenities." },
      { title: "New homes", text: "Santa Clarita has newer neighborhoods alongside its established streets, so new construction is part of the mix for buyers here." },
    ],
    aroundIntro:
      "Santa Clarita is mostly a driving city. Walk Score gives the city an average of 35, and the most walkable neighborhoods are in Valencia, including Bridgeport (61), Tres Robles (55), and Valencia North Valley and Old Orchard (52 each). The Metrolink Antelope Valley Line serves the area. ZIP codes cross community lines: 91354 and 91355 are Valencia, 91350 is Saugus and central Santa Clarita, 91351 and 91387 are Canyon Country and 91321 is Newhall.",
    favoritesIntro: "Things to do in Santa Clarita and Valencia.",
    favorites: [
      {
        column: "Shopping and attractions",
        items: [
          { name: "Valencia Town Center", text: "Shopping, dining and a movie theater" },
          { name: "Six Flags Magic Mountain", text: "The area's best-known attraction, in Valencia" },
        ],
      },
      {
        column: "History",
        items: [
          { name: "Old Town Newhall", text: "The historic heart of the city's oldest community" },
          { name: "Saugus Train Station", text: "A historic landmark in Saugus" },
        ],
      },
      {
        column: "Outdoors",
        items: [
          { name: "Placerita Canyon Nature Center", text: "Trails and nature programs" },
          { name: "Vasquez Rocks County Park", text: "Dramatic rock formations and hiking" },
          { name: "Angeles National Forest", text: "Mountains and trails on the city's edge" },
        ],
      },
    ],
    agentTitle: "Work with a Santa Clarita Real Estate Agent",
    agent:
      "If you're looking for a real estate agent in Santa Clarita, Stacey Leahy is a Compass agent who works with buyers and sellers in Santa Clarita and Valencia from her Studio City office. Buying? See how Stacey works with buyers on the Buy page. Selling? See her plan for listing a home on the Sell page.",
    faqTitle: "Santa Clarita and Valencia FAQ",
    faqs: [
      { q: "Is Valencia part of Santa Clarita?", a: "Yes. Valencia is one of four communities, with Saugus, Newhall and Canyon Country, that joined together to form the City of Santa Clarita in 1987. Most of Valencia is inside the city limits, but a few parts lie in unincorporated Los Angeles County, so check the address if it matters for taxes, schools or services." },
      { q: "Where is Santa Clarita?", a: "Santa Clarita is a city in northwestern Los Angeles County, in the Santa Clarita Valley, north of Los Angeles. It's the third-largest city in the county." },
      { q: "What are the best neighborhoods in Santa Clarita?", a: "It depends on what you want. Valencia is the planned community with parks, paths and the most walkable areas. Saugus has a mix of home styles, Newhall is the historic center, and Canyon Country is on the east side near the mountains." },
      { q: "What ZIP codes does Santa Clarita have?", a: "The main ZIP codes are 91354 and 91355 (Valencia), 91350 (Saugus and central Santa Clarita), 91351 and 91387 (Canyon Country) and 91321 (Newhall). ZIP codes cross community lines, so check each address." },
      { q: "What kinds of homes are for sale in Santa Clarita and Valencia?", a: "Santa Clarita and Valencia have single-family homes, condos, townhomes and newer-construction neighborhoods. Search the live listings above to see what's available today." },
    ],
    nearby: [
      { name: "Studio City", href: "/neighborhoods/studio-city" },
      { name: "Burbank", href: "/neighborhoods/burbank" },
    ],
  },
};
