import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/Article";
import { getPost, posts } from "@/content/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stacey-asks/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? { title: p.title, description: p.description } : {};
}

export default async function ArticlePage({ params }: PageProps<"/stacey-asks/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const index = posts.indexOf(post);
  return <Article post={post} base="/stacey-asks" section="Stacey Asks" more={[posts[(index + 1) % posts.length], posts[(index + 2) % posts.length]]} />;
}
