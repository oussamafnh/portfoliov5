"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import posts from "../assets/blog.json";

type Post = {
  slug: string;
  title: string;
  date: string;
  coverImage?: string;
  tags: string[];
  readTime: string;
  excerpt: string;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

const chip =
  "rounded-full border border-[color:color-mix(in_srgb,var(--nav-item-inactive-text)_12%,transparent)] bg-[color-mix(in_srgb,var(--nav-bg)_78%,transparent)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--foreground)]/80 backdrop-blur-md";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

function FadeAtTop({
  children,
  desktopOnly = false,
}: {
  children: React.ReactNode;
  desktopOnly?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.14", "end 0.14"] });
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.55], [0, -28]);
  const fade = !desktopOnly || isDesktop;

  return (
    <motion.div ref={ref} style={fade ? { opacity, y } : undefined}>
      {children}
    </motion.div>
  );
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Cover({
  post,
  sizes,
  priority = false,
  className = "",
}: {
  post: Post;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[var(--foreground)]/5 ${className}`}
      style={{ aspectRatio: "16 / 9" }}
    >
      {post.coverImage && (
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
}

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

function SearchIcon({ className = "" }: { className?: string }) {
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
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CloseIcon({ className = "" }: { className?: string }) {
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
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function FeaturedPost({ post }: { post: Post }) {
  return (
    <FadeAtTop>
      <Reveal delay={0.2}>
        <Link
          href={`/blog/${post.slug}`}
          className="group relative block transition-transform duration-300 active:scale-[0.98] lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:active:scale-100"
        >
          <div className="relative lg:col-span-7">
            <Cover post={post} priority sizes="(min-width: 1024px) 45vw, 92vw" className="rounded-xl" />
            <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-black/40 via-transparent to-black/10" />
            <span className={`absolute left-3 top-3 ${chip}`}>Latest · {post.tags[0]}</span>
            <span className={`absolute bottom-3 right-3 ${chip}`}>{post.readTime}</span>
          </div>

          <div className="flex flex-col gap-3 px-1 pt-5 lg:col-span-5 lg:gap-5 lg:px-0 lg:pt-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]/40">
              {formatDate(post.date)}
            </p>
            <h2
              className="font-normal leading-[1.05] tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--main)]"
              style={{ fontSize: "clamp(28px, 3.2vw, 48px)" }}
            >
              {post.title}
            </h2>
            <p
              className="line-clamp-2 font-light leading-[1.75] text-[var(--foreground)]/55 lg:line-clamp-4"
              style={{ fontSize: "clamp(14px, 1vw, 16px)" }}
            >
              {post.excerpt}
            </p>
            <span className="mt-2 inline-flex h-12 w-fit items-center gap-3 rounded-full bg-[var(--foreground)] pl-6 pr-2 text-[13px] font-medium text-[var(--background)] transition-colors duration-300 group-hover:bg-[var(--main)]">
              Read article
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)]">
                <FlyArrow className="h-4 w-4" />
              </span>
            </span>
          </div>
        </Link>
      </Reveal>
    </FadeAtTop>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <FadeAtTop>
      <Reveal>
        <Link
          href={`/blog/${post.slug}`}
          className="group relative block transition-transform duration-300 active:scale-[0.98]"
        >
          <div className="relative">
            <Cover post={post} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 92vw" className="rounded-lg" />
            <div className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            <span className={`absolute left-3 top-3 ${chip}`}>{post.tags[0]}</span>
            <span className={`absolute bottom-3 left-3 ${chip}`}>{post.readTime}</span>
            <span className="absolute -bottom-5 right-4 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[var(--background)] bg-[var(--foreground)] text-[var(--background)] transition-colors duration-300 group-hover:bg-[var(--main)] group-active:bg-[var(--main)]">
              <FlyArrow className="h-5 w-5" />
            </span>
          </div>

          <div className="flex flex-col gap-2 px-1 pt-7">
            <h2 className="pr-10 text-[21px] font-medium leading-[1.15] tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--main)]">
              {post.title}
            </h2>
            <p className="font-mono text-[11px] tracking-wide text-[var(--foreground)]/40">
              {formatDate(post.date)}
            </p>
          </div>
        </Link>
      </Reveal>
    </FadeAtTop>
  );
}

export default function BlogListClient() {
  const allPosts = posts as unknown as Post[];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 150);
      return () => clearTimeout(t);
    }
  }, [open]);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return allPosts;
    return allPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [allPosts, q]);

  const searching = q.length > 0;
  const first = results[0];
  const rest = results.slice(1);

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto w-[92%] pb-28 pt-10 lg:w-[78%] lg:py-32">
        <div className="flex flex-col gap-10 lg:gap-16">
          <FadeAtTop desktopOnly>
            <div className="relative flex items-center justify-between gap-4 pr-[15%] lg:pr-0">
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.h1
                    className="font-light leading-[1.2] tracking-tight text-[var(--foreground)]"
                    style={{ fontSize: "clamp(48px, 6.4vw, 84px)" }}
                    animate={{ opacity: open ? 0 : 1, y: open ? -12 : 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Blog
                  </motion.h1>
                </motion.div>
              </div>

              <motion.div
                className="absolute inset-y-0 left-0 right-[calc(15%+4rem)] flex items-center lg:right-16"
                initial={false}
                animate={{ opacity: open ? 1 : 0, y: open ? 0 : 12 }}
                transition={{ duration: 0.4, delay: open ? 0.12 : 0, ease: [0.16, 1, 0.3, 1] }}
                style={{ pointerEvents: open ? "auto" : "none" }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") close();
                  }}
                  placeholder="Search articles..."
                  tabIndex={open ? 0 : -1}
                  aria-label="Search articles"
                  className="w-full border-b border-[var(--foreground)]/20 bg-transparent pb-2 font-light tracking-tight text-[var(--foreground)] outline-none transition-colors duration-300 placeholder:text-[var(--foreground)]/20 lg:placeholder:text-[22px] focus:border-[var(--main)]"
                  style={{ fontSize: "clamp(28px, 4vw, 56px)" }}
                />
              </motion.div>

              <motion.button
                type="button"
                onClick={() => (open ? close() : setOpen(true))}
                aria-label={open ? "Close search" : "Open search"}
                className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-[var(--foreground)]/20 text-[var(--foreground)] transition-colors duration-300 hover:border-[var(--main)] hover:bg-[var(--main)] hover:text-[var(--background)] lg:h-14 lg:w-14"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {open ? <CloseIcon className="h-5 w-5" /> : <SearchIcon className="h-5 w-5" />}
              </motion.button>
            </div>
          </FadeAtTop>

          {searching && (
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]/40">
              {results.length} {results.length === 1 ? "result" : "results"} for “{query.trim()}”
            </p>
          )}

          {results.length === 0 && (
            <p className="py-16 text-center text-[16px] font-light text-[var(--foreground)]/40">
              Nothing found. Try another keyword.
            </p>
          )}

          {!searching && first && <FeaturedPost post={first} />}

          {!searching && rest.length > 0 && (
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}

          {searching && results.length > 0 && (
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
              {results.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}