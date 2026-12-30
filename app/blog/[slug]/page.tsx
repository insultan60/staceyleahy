import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/Article";
import { agent, blogPosts, getBlogPost, posts } from "@/content/site";

const BASE = "https://www.staceyleahyhomes.com";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getBlogPost((await params).slug);
  if (!p) return {};
  return { title: { absolute: p.seoTitle }, description: p.description, alternates: { canonical: `${BASE}/blog/${p.slug}` } };
}

export default async function BlogArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();

  const url = `${BASE}/blog/${post.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.iso,
      dateModified: post.iso,
      mainEntityOfPage: url,
      ...(post.image && { image: `${BASE}${post.image.src}` }),
      author: { "@type": "Person", name: agent.name, url: `${BASE}/about` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  const more = [...blogPosts.filter((p) => p !== post), ...posts.map((p) => ({ ...p, base: "/stacey-asks" }))].slice(0, 2);

  return (
    <>
      <Article post={post} base="/blog" section="Blog" more={more} byline={`Compass · Studio City · CA DRE# ${agent.dre}`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
