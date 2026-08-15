/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import posts from "../assets/blog.json";

function RevealOnScroll({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "0px 0px -60px 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function FeaturedCard({ post, delay = 0 }: { post: any; delay?: number }) {
  return (
    <RevealOnScroll delay={delay}>
      <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-0">
        <div className="relative w-full overflow-hidden rounded-xl" style={{ aspectRatio: "16/9" }}>
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7 flex flex-col gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              {post.tags.slice(0, 3).map((tag: string) => (
                <span key={tag} className="font-mono text-[9px] tracking-widest uppercase text-[var(--main)]">
                  {tag}
                </span>
              ))}
            </div>
            <h2
              className="font-black leading-tight tracking-tight text-white"
              style={{ fontSize: "clamp(16px, 2vw, 26px)" }}
            >
              {post.title}
            </h2>
            <p
              className="font-medium leading-relaxed text-white/55 line-clamp-2 hidden lg:block"
              style={{ fontSize: "clamp(12px, 0.85vw, 13px)" }}
            >
              {post.excerpt}
            </p>
            <div className="flex items-center gap-3 mt-1">
              <span className="font-mono text-[10px] text-white/35 tracking-wide">
                {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
              </span>
              <span className="w-px h-3 bg-white/20" />
              <span className="font-mono text-[10px] text-white/35 tracking-wide">
                {post.readTime}
              </span>
              <motion.span
                className="ml-auto text-white/30 group-hover:text-[var(--main)] transition-colors duration-200"
                whileHover={{ x: 3 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" /><path d="M7 7h10v10" />
                </svg>
              </motion.span>
            </div>
          </div>
        </div>
      </Link>
    </RevealOnScroll>
  );
}

function ListCard({ post, index }: { post: any; index: number }) {
  return (
    <RevealOnScroll delay={index * 0.05}>
      <Link
        href={`/blog/${post.slug}`}
        className="group flex flex-col lg:flex-row gap-5 lg:gap-8 py-7 border-b border-[var(--foreground)]/8"
      >
        {post.coverImage && (
          <div
            className="relative w-full lg:w-44 flex-shrink-0 overflow-hidden rounded-lg"
            style={{ aspectRatio: "16/9" }}
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="flex flex-col justify-between gap-3 flex-1">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              {post.tags.slice(0, 3).map((tag: string) => (
                <span key={tag} className="font-mono text-[9px] tracking-widest uppercase text-[var(--main)]">
                  {tag}
                </span>
              ))}
            </div>
            <h2
              className="font-bold leading-snug tracking-tight text-[var(--foreground)] group-hover:text-[var(--main)] transition-colors duration-200"
              style={{ fontSize: "clamp(15px, 1.3vw, 19px)" }}
            >
              {post.title}
            </h2>
            <p
              className="font-medium leading-relaxed text-[var(--foreground)]/45 line-clamp-2 hidden lg:block"
              style={{ fontSize: "clamp(12px, 0.85vw, 13px)" }}
            >
              {post.excerpt}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-[var(--foreground)]/30 tracking-wide">
              {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
            </span>
            <span className="w-px h-3 bg-[var(--foreground)]/15" />
            <span className="font-mono text-[10px] text-[var(--foreground)]/30 tracking-wide">
              {post.readTime}
            </span>
            <motion.span
              className="ml-auto text-[var(--foreground)]/20 group-hover:text-[var(--main)] transition-colors duration-200"
              whileHover={{ x: 3 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" /><path d="M7 7h10v10" />
              </svg>
            </motion.span>
          </div>
        </div>
      </Link>
    </RevealOnScroll>
  );
}

export default function BlogListClient() {
  const allPosts = posts as any[];
  const featured = allPosts.slice(0, 2);
  const rest = allPosts.slice(2);

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <div className="w-[90%] lg:w-[78%] mx-auto py-32">
        <div className="flex flex-col gap-16">

          {/* Header */}
          <div className="overflow-hidden">
            <motion.h1
              className="font-black uppercase leading-[0.85] tracking-tighter text-[var(--foreground)]"
              style={{ fontSize: "clamp(42px, 7vw, 88px)" }}
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              Blog
            </motion.h1>
          </div>

          {featured.length > 0 && (
            <>
              <div className="hidden lg:grid grid-cols-2 gap-5">
                {featured.map((post, i) => (
                  <FeaturedCard key={post.slug} post={post} delay={0.2 + i * 0.1} />
                ))}
              </div>

              <div className="flex flex-col border-t border-[var(--foreground)]/8 lg:hidden">
                {featured.map((post, i) => (
                  <ListCard key={post.slug} post={post} index={i} />
                ))}
              </div>
            </>
          )}

          {rest.length > 0 && (
            <div className="flex flex-col border-t border-[var(--foreground)]/8 lg:border-t-0">
              {rest.map((post, i) => (
                <ListCard key={post.slug} post={post} index={i} />
              ))}
            </div>
          )}

        </div>
      </div>
    </main>
  );
}