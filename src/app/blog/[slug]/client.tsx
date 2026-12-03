"use client";

import Link from "next/link";
import Image from "next/image";
import { Caveat } from "next/font/google";
import { TransitionReady, TransitionStyle, useTransitionNav } from "../../../components/page-transition";

type Post = {
  slug: string;
  title: string;
  date: string;
  coverImage?: string;
  tags: string[];
  readTime: string;
  excerpt: string;
  content: string;
};

const LINE = "border-dashed border-foreground/25";
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });

function ArrowIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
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

function FlyArrow({ size = 16 }: { size?: number }) {
  const ease = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
  return (
    <span className="relative block overflow-hidden" style={{ width: size, height: size }}>
      <ArrowIcon
        size={size}
        className={`absolute inset-0 ${ease} group-hover:-translate-y-full group-hover:translate-x-full group-active:-translate-y-full group-active:translate-x-full`}
      />
      <ArrowIcon
        size={size}
        className={`absolute inset-0 -translate-x-full translate-y-full ${ease} group-hover:translate-x-0 group-hover:translate-y-0 group-active:translate-x-0 group-active:translate-y-0`}
      />
    </span>
  );
}

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none ${className}`}
    >
      <path d="M12 2c.8 5.5 3.5 8.2 10 10-6.5 1.8-9.2 4.5-10 10-.8-5.5-3.5-8.2-10-10 6.5-1.8 9.2-4.5 10-10z" />
    </svg>
  );
}

function Hand({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`${hand.className} pointer-events-none select-none whitespace-nowrap font-bold ${className}`}>
      {children}
    </span>
  );
}

function Cross({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className={`pointer-events-none absolute z-20 h-3 w-3 text-foreground/60 ${className}`}
    >
      <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function Block({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative border-t ${LINE} ${className}`}>
      <Cross className="-left-[6.5px] -top-[5.5px]" />
      <Cross className="-right-[6.5px] -top-[5.5px]" />
      {children}
    </div>
  );
}

function TagChips({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-foreground/70">
      {tags.map((t, i) => (
        <span key={t} className="inline-flex items-center gap-2.5">
          {i > 0 && <span className="h-[3px] w-[3px] rounded-full bg-secondary" />}
          {t}
        </span>
      ))}
    </div>
  );
}

function BackButton() {
  const go = useTransitionNav();
  return (
    <Link
      href="/blog"
      onClick={(e) => go(e, "/blog")}
      className="group inline-flex h-12 w-fit items-center gap-2.5 rounded-full bg-foreground pl-6 pr-1.5 text-[13px] font-medium text-background transition-colors duration-300 hover:bg-blush hover:text-[var(--nav-item-active-text)]"
    >
      All articles
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground">
        <FlyArrow size={16} />
      </span>
    </Link>
  );
}

export default function BlogPostClient({ post }: { post: Post }) {
  const go = useTransitionNav();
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
    <main className="min-h-screen bg-background">
      <TransitionStyle />
      <TransitionReady />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={`relative border-b pt-24 ${LINE}`}>
        <div className="pointer-events-none absolute inset-x-0 top-24 h-0 border-t border-dashed border-foreground/25" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24">
          <div className={`mx-auto h-full w-[calc(100%-1.5rem)] max-w-5xl border-x sm:w-[calc(100%-3rem)] ${LINE}`} />
        </div>

        <div className={`relative mx-auto w-[calc(100%-1.5rem)] max-w-5xl border-x sm:w-[calc(100%-3rem)] ${LINE}`}>
          <Cross className="-left-[6.5px] -top-[5.5px]" />
          <Cross className="-right-[6.5px] -top-[5.5px]" />
          <Cross className="-bottom-[6.5px] -left-[6.5px]" />
          <Cross className="-bottom-[6.5px] -right-[6.5px]" />

          <div className="flex flex-col gap-8 px-5 pb-10 pt-14 sm:px-10 sm:pb-14 sm:pt-20">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <Link
                href="/blog"
                onClick={(e) => go(e, "/blog")}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-main transition-opacity duration-300 hover:opacity-70"
              >
                Blog
              </Link>
              <span className="flex items-center gap-1.5 text-secondary">
                <Hand className="-rotate-2 text-2xl sm:text-3xl">enjoy the read</Hand>
                <Sparkle className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
            </div>

            <div className="flex flex-col gap-5">
              <h1 className="max-w-3xl text-[clamp(28px,4vw,42px)] font-black leading-[1.1] tracking-tight text-foreground">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/50">
                <span>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                <span>{post.readTime}</span>
              </div>
              {post.tags?.length > 0 && <TagChips tags={post.tags} />}
            </div>
          </div>

          {post.coverImage && (
            <Block>
              <div
                className="relative aspect-[1/0.55] w-full overflow-hidden bg-foreground/5"
                style={{ viewTransitionName: `cover-${post.slug}` }}
              >
                <Image src={post.coverImage} alt={post.title} fill priority className="object-cover object-top" />
              </div>
            </Block>
          )}

          <Block>
            <article
              className="blog-content px-5 py-10 sm:px-10 sm:py-14"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </Block>

          <Block>
            <div className="flex flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
              <BackButton />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/30">
                Oussama Fannah &copy; 2026
              </span>
            </div>
          </Block>
        </div>
      </section>

      <style>{`
        .blog-content {
          color: var(--foreground);
          font-size: 14px;
          line-height: 1.8;
          font-weight: 300;
        }
        @media (min-width: 640px) {
          .blog-content { font-size: 15px; }
        }
        .blog-content h2 {
          font-size: clamp(22px, 2.5vw, 32px);
          font-weight: 500;
          line-height: 1.3;
          letter-spacing: -0.02em;
          color: var(--foreground);
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
        }
        .blog-content h3 {
          font-size: clamp(18px, 2vw, 22px);
          font-weight: 500;
          line-height: 1.3;
          letter-spacing: -0.01em;
          color: var(--foreground);
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .blog-content > :first-child { margin-top: 0; }
        .blog-content p {
          margin-bottom: 1.25rem;
          opacity: 0.65;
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
          opacity: 0.65;
        }
        .blog-content ul li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.8em;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--main);
        }
        .blog-content ol li { list-style: decimal inside; opacity: 0.65; }
        .blog-content pre {
          background: var(--foreground);
          color: var(--background);
          padding: 1rem 1.25rem;
          overflow-x: auto;
          margin: 1.5rem 0;
          font-size: 12px;
          line-height: 1.7;
        }
        .blog-content code {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 0.875em;
          background: var(--foreground);
          color: var(--background);
          padding: 0.15em 0.4em;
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
          border-bottom: 1px solid color-mix(in srgb, var(--foreground) 15%, transparent);
          vertical-align: top;
          min-width: 8rem;
        }
        .blog-content th {
          font-family: ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-weight: 500;
          color: var(--main);
          border-bottom: 1px solid var(--main);
          white-space: nowrap;
        }
        @media (max-width: 640px) {
          .blog-content table { display: block; overflow-x: auto; }
        }
        .blog-content td { opacity: 0.65; }
        .blog-content td:first-child { opacity: 1; font-weight: 400; }
        .blog-content tbody tr:hover td { background: color-mix(in srgb, var(--main) 6%, transparent); }
        .blog-content hr {
          border: none;
          border-top: 1px solid var(--foreground);
          opacity: 0.15;
          margin: 2.5rem 0;
        }
        .blog-content img { width: 100%; margin: 1.5rem 0; }
        .blog-content .video-embed {
          margin: 1.5rem 0;
          overflow: hidden;
          aspect-ratio: 16/9;
        }
        .blog-content .video-embed iframe { width: 100%; height: 100%; border: none; }
      `}</style>
    </main>
  );
}