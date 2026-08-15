import { Metadata } from "next";
import BlogListClient from "./BlogListClient";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts on software engineering, web development, and building things | by Oussama Fannah.",
  alternates: {
    canonical: "https://oussamafnh.dev/blog",
  },
  openGraph: {
    title: "Blog | Oussama Fannah",
    description: "Thoughts on software engineering, web development, and building things.",
    url: "https://oussamafnh.dev/blog",
    siteName: "Oussama Fannah",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Blog | Oussama Fannah" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Oussama Fannah",
    description: "Thoughts on software engineering, web development, and building things.",
    images: ["/og-image.png"],
    creator: "@OTFnnh",
  },
};

export default function BlogPage() {
  return <BlogListClient />;
}