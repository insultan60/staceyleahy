import { agent, type Post } from "@/content/site";

export const SITE_URL = "https://www.staceyleahyhomes.com";

/** Stacey as a business. Office hours are left out until she approves them. */
export const agentSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${SITE_URL}/#agent`,
  name: agent.name,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/home/hero-palms.jpg`,
  logo: `${SITE_URL}/icon.svg`,
  telephone: "+1-424-522-8484",
  email: agent.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: agent.office[0],
    addressLocality: "Studio City",
    addressRegion: "CA",
    postalCode: "91604",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 34.1442099, longitude: -118.3932657 },
  areaServed: ["Studio City", "Toluca Lake", "Burbank", "Sherman Oaks", "Encino", "North Hollywood", "Los Angeles"],
  parentOrganization: { "@type": "Organization", name: "Compass" },
  sameAs: [
    "https://www.instagram.com/staceyleahyhomes/",
    "https://www.facebook.com/StaceyLeahyhomes/",
    "https://www.linkedin.com/in/stacey-leahy-59645070/",
    "https://www.youtube.com/channel/UCExwexNn676sGzaCXa3YPGw",
    "https://www.compass.com/agents/stacey-leahy/",
  ],
};

/** An article, described with its own title, date and photo. base is "/blog" or "/stacey-asks". */
export function articleSchema(post: Post, base: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    ...(post.image && { image: `${SITE_URL}${post.image.src}` }),
    datePublished: post.iso,
    dateModified: post.iso,
    author: { "@type": "Person", name: agent.name, url: `${SITE_URL}/about` },
    mainEntityOfPage: `${SITE_URL}${base}/${post.slug}`,
  };
}
