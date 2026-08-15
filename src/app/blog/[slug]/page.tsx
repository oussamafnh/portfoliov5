/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from "next";
import { notFound } from "next/navigation";
import posts from "../../assets/blog.json";
import BlogPostClient from "./client";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return (posts as any[]).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = (posts as any[]).find((p) => p.slug === slug);
  if (!post) return {};

  const BASE_URL = "https://oussamafnh.dev";

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `${BASE_URL}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${BASE_URL}/blog/${post.slug}`,
      siteName: "Oussama Fannah",
      type: "article",
      publishedTime: post.date,
      authors: ["Oussama Fannah"],
      images: post.coverImage
        ? [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }]
        : [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      creator: "@OTFnnh",
      images: post.coverImage ? [post.coverImage] : ["/og-image.png"],
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = (posts as any[]).find((p) => p.slug === slug);
  if (!post) notFound();
  return <BlogPostClient post={post} />;
}