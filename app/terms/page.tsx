import type { Metadata } from "next";
import { marked } from "marked";
import PageHero from "@/components/PageHero";
import { agent, termsMarkdown } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & privacy",
  description: "Read the privacy policy and terms of use for Stacey Leahy's website, including how your information is handled and how to contact Stacey with questions.",
};

// The captured text gives the office city as Los Angeles; use the same address as the footer
const OLD_ADDRESS = /12001 Ventura Place, Suite 100\s+Los Angeles,\s+### CA\s+91604/;

export default function TermsPage() {
  // Text captured from Stacey's previous site; trusted and rendered at build time
  const html = marked.parse(termsMarkdown.replace(OLD_ADDRESS, agent.office.join("\n\n")), { async: false }) as string;
  return (
    <>
      <PageHero
        eyebrow="Legal"
        crumbs={[{ label: "Terms & privacy" }]}
        title={
          <>
            Privacy policy
            <br />
            <em className="text-gold-300">&amp; terms of use.</em>
          </>
        }
      />
      <section className="bg-ivory py-20 sm:py-28">
        <div className="prose-article mx-auto max-w-3xl px-5 text-base break-words [&_a]:break-all sm:px-8" dangerouslySetInnerHTML={{ __html: html }} />
      </section>
    </>
  );
}
