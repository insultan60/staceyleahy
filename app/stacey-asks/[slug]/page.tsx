import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/Article";
import JsonLd from "@/components/JsonLd";
import { getPost, posts } from "@/content/site";
import { articleSchema } from "@/lib/schema";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stacey-asks/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? { title: { absolute: p.title }, description: p.description } : {};
}

export default async function ArticlePage({ params }: PageProps<"/stacey-asks/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const index = posts.indexOf(post);
  return (
    <>
      <JsonLd data={articleSchema(post, "/stacey-asks")} />
      <Article post={post} base="/stacey-asks" section="Stacey Asks" more={[posts[(index + 1) % posts.length], posts[(index + 2) % posts.length]]} />
    </>
  );
}
