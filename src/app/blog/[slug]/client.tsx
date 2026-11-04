/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function FadeOnScroll({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end 0.35", "end 0.0"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -30]);
  return (
    <motion.div ref={ref} style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  );
}

export default function BlogPostClient({ post }: { post: any }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: post.coverImage || "https://oussamafnh.dev/og-image.png",
    url: `https://oussamafnh.dev/blog/${post.slug}`,
    inLanguage: "en-US",
    author: {
      "@type": "Person",
      name: "Oussama Fannah",
      url: "https://oussamafnh.dev",
    },
    publisher: {
      "@type": "Person",
      name: "Oussama Fannah",
      url: "https://oussamafnh.dev",
    },
    keywords: post.tags?.join(", "),
    articleSection: post.tags?.[0] || "Blog",
    wordCount: post.content?.replace(/<[^>]+>/g, "").split(/\s+/).length,
  };

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="w-[90%] lg:w-[50%] mx-auto pt-40 pb-24 lg:py-32">
        <div className="flex flex-col gap-8 lg:gap-12">

          <FadeOnScroll>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
            >
              <Link
                href="/blog"
                className="group flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] uppercase text-[var(--foreground)]/35 hover:text-[var(--main)] transition-colors duration-200 w-fit"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="rotate-180 group-hover:-translate-x-1 transition-transform duration-200"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
                All posts
              </Link>
            </motion.div>
          </FadeOnScroll>

          <FadeOnScroll className="-mt-4 lg:-mt-7">
            <div className="flex flex-col gap-4 lg:gap-6">
              <motion.div
                className="flex items-center gap-3 flex-wrap"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              >
                {post.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] tracking-widest uppercase text-[var(--main)]"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>

              <div className="overflow-hidden">
                <motion.h1
                  className="font-black leading-[1.05] tracking-tight text-[var(--foreground)]"
                  style={{ fontSize: "clamp(26px, 6vw, 52px)" }}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {post.title}
                </motion.h1>
              </div>

              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
              >
                <span className="font-mono text-[11px] text-[var(--foreground)]/35 tracking-wide">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                <span className="w-px h-3 bg-[var(--foreground)]/15" />
                <span className="font-mono text-[11px] text-[var(--foreground)]/35 tracking-wide">
                  {post.readTime}
                </span>
              </motion.div>
            </div>
          </FadeOnScroll>

          {post.coverImage && (
            <FadeOnScroll>
              <motion.div
                className="relative w-full overflow-hidden rounded-lg"
                style={{ aspectRatio: "16/9" }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </FadeOnScroll>
          )}

          <FadeOnScroll>
            <motion.article
              className="blog-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </FadeOnScroll>

          <FadeOnScroll>
            <motion.div
              className="pt-6 lg:pt-8 border-t border-[var(--foreground)]/8 flex items-center justify-between"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65, ease: "easeOut" }}
            >
              <Link
                href="/blog"
                className="group flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] uppercase text-[var(--foreground)]/35 hover:text-[var(--main)] transition-colors duration-200"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="rotate-180 group-hover:-translate-x-1 transition-transform duration-200"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
                All posts
              </Link>
              <span className="font-mono text-[11px] text-[var(--foreground)]/20 tracking-wide">
                Oussama Fannah
              </span>
            </motion.div>
          </FadeOnScroll>

        </div>
      </div>

      <style>{`
        .blog-content {
          color: var(--foreground);
          font-size: clamp(14px, 4vw, 17px);
          line-height: 1.85;
          font-weight: 300;
        }
        .blog-content h2 {
          font-size: clamp(18px, 5vw, 28px);
          font-weight: 900;
          letter-spacing: -0.03em;
          color: var(--foreground);
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
          text-transform: uppercase;
        }
        .blog-content h3 {
          font-size: clamp(15px, 4vw, 21px);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--foreground);
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .blog-content p {
          margin-bottom: 1.25rem;
          opacity: 0.8;
        }
        .blog-content strong {
          font-weight: 700;
          color: var(--foreground);
          opacity: 1;
        }
        .blog-content a {
          color: var(--main);
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: opacity 0.2s;
        }
        .blog-content a:hover { opacity: 0.7; }
        .blog-content blockquote {
          border-left: 2px solid var(--main);
          padding-left: 1rem;
          margin: 1.5rem 0;
          color: var(--foreground);
          opacity: 0.6;
          font-style: italic;
        }
        .blog-content ul, .blog-content ol {
          margin: 1.25rem 0;
          padding-left: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .blog-content ul li {
          list-style: none;
          position: relative;
          padding-left: 1rem;
          opacity: 0.8;
        }
        .blog-content ul li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.65em;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--main);
        }
        .blog-content ol li { list-style: decimal; opacity: 0.8; }
        .blog-content pre {
          background: var(--foreground);
          color: var(--background);
          padding: 1rem 1.25rem;
          border-radius: 8px;
          overflow-x: auto;
          margin: 1.5rem 0;
          font-size: 12px;
          line-height: 1.7;
        }
        .blog-content code {
          font-family: monospace;
          font-size: 0.875em;
          background: var(--foreground);
          color: var(--background);
          padding: 0.15em 0.4em;
          border-radius: 4px;
        }
        .blog-content pre code { background: transparent; padding: 0; color: inherit; }
        .blog-content table {
          display: table;
          width: 100%;
          table-layout: auto;
          border-collapse: collapse;
          margin: 1.75rem 0;
          font-size: 0.9em;
          line-height: 1.6;
        }
        .blog-content th, .blog-content td {
          text-align: left;
          padding: 0.7rem 1rem;
          border-bottom: 1px solid color-mix(in srgb, var(--foreground) 12%, transparent);
          vertical-align: top;
          min-width: 8rem;
        }
        .blog-content th {
          font-family: monospace;
          font-size: 0.72em;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 700;
          color: var(--main);
          border-bottom: 1px solid var(--main);
          white-space: nowrap;
        }
        @media (max-width: 640px) {
          .blog-content table { display: block; overflow-x: auto; }
        }
        .blog-content td { opacity: 0.8; }
        .blog-content td:first-child { opacity: 1; font-weight: 600; }
        .blog-content tbody tr:hover td { background: color-mix(in srgb, var(--main) 6%, transparent); }
        .blog-content hr {
          border: none;
          border-top: 1px solid var(--foreground);
          opacity: 0.1;
          margin: 2.5rem 0;
        }
        .blog-content img { width: 100%; border-radius: 8px; margin: 1.5rem 0; }
        .blog-content .video-embed {
          margin: 1.5rem 0;
          border-radius: 8px;
          overflow: hidden;
          aspect-ratio: 16/9;
        }
        .blog-content .video-embed iframe { width: 100%; height: 100%; border: none; }
      `}</style>
    </main>
  );
}