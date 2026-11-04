/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const chip =
  "rounded-full border border-[color:color-mix(in_srgb,var(--nav-item-inactive-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--nav-bg)_78%,transparent)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--foreground)]/80 backdrop-blur-md";

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function FlyArrow({ className = "h-4 w-4" }: { className?: string }) {
  const ease = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <ArrowIcon
        className={`absolute inset-0 h-full w-full ${ease} group-hover:-translate-y-full group-hover:translate-x-full group-active:-translate-y-full group-active:translate-x-full`}
      />
      <ArrowIcon
        className={`absolute inset-0 h-full w-full -translate-x-full translate-y-full ${ease} group-hover:translate-x-0 group-hover:translate-y-0 group-active:translate-x-0 group-active:translate-y-0`}
      />
    </span>
  );
}

function BackButton() {
  return (
    <Link
      href="/blog"
      className="group inline-flex h-12 w-full items-center justify-between gap-3 rounded-full bg-[var(--foreground)] pl-6 pr-2 text-[13px] font-medium text-[var(--background)] transition-colors duration-300 hover:bg-[var(--main)] active:bg-[var(--main)] lg:w-fit lg:justify-start"
    >
      All articles
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)]">
        <FlyArrow className="h-4 w-4" />
      </span>
    </Link>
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
      <div className="mx-auto w-[92%] pb-24 pt-10 lg:w-[50%] lg:py-32">
        <div className="flex flex-col gap-8 lg:gap-12">

          <>
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="max-w-[80%] overflow-hidden pb-1 lg:max-w-none">
                <motion.h1
                  className="font-normal leading-[1.12] tracking-tight text-[var(--foreground)]"
                  style={{ fontSize: "clamp(30px, 6vw, 56px)" }}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {post.title}
                </motion.h1>
              </div>

              <motion.p
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]/40"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
              >
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </motion.p>
            </div>
          </>

          {post.coverImage && (
            <>
              <motion.div
                className="relative w-full overflow-hidden rounded-xl"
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
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
                <span className={`absolute left-3 top-3 ${chip}`}>{post.tags[0]}</span>
                <span className={`absolute bottom-3 right-3 ${chip}`}>{post.readTime}</span>
              </motion.div>
            </>
          )}

          <>
            <motion.article
              className="blog-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </>

          <>
            <motion.div
              className="flex flex-col gap-4 border-t border-[var(--foreground)]/10 pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:pt-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65, ease: "easeOut" }}
            >
              <BackButton />

              <span className="text-center font-mono text-[11px] tracking-wide text-[var(--foreground)]/30 lg:text-right">
                Oussama Fannah
              </span>
            </motion.div>
          </>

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
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--foreground);
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
        }
        .blog-content h3 {
          font-size: clamp(15px, 4vw, 21px);
          font-weight: 500;
          letter-spacing: -0.01em;
          color: var(--foreground);
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .blog-content p {
          margin-bottom: 1.25rem;
          opacity: 0.8;
          text-align: justify;
          hyphens: auto;
        }
        .blog-content li, .blog-content blockquote {
          text-align: justify;
          hyphens: auto;
        }
        .blog-content strong {
          font-weight: 500;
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
          padding-left: 0;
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
        .blog-content ol li { list-style: decimal inside; opacity: 0.8; }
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
          font-weight: 500;
          color: var(--main);
          border-bottom: 1px solid var(--main);
          white-space: nowrap;
        }
        @media (max-width: 640px) {
          .blog-content table { display: block; overflow-x: auto; }
        }
        .blog-content td { opacity: 0.8; }
        .blog-content td:first-child { opacity: 1; font-weight: 400; }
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