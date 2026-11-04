"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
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

function FadeAtTop({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.14", "end 0.14"] });
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.55], [0, -28]);

  return (
    <motion.div ref={ref} style={{ opacity, y }}>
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

function Meta({ post }: { post: Post }) {
  return (
    <p className="font-mono text-[11px] tracking-wide text-[var(--foreground)]/40">
      {post.tags[0]} · {formatDate(post.date)} · {post.readTime}
    </p>
  );
}

function BigPost({ post }: { post: Post }) {
  return (
    <FadeAtTop>
      <Reveal delay={0.2}>
        <Link href={`/blog/${post.slug}`} className="group grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Cover post={post} priority sizes="(min-width: 1024px) 39vw, 90vw" className="rounded-2xl" />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-6">
            <Meta post={post} />
            <h2
              className="font-black leading-[1.05] tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--main)]"
              style={{ fontSize: "clamp(24px, 2.6vw, 38px)" }}
            >
              {post.title}
            </h2>
            <p
              className="line-clamp-4 font-medium leading-relaxed text-[var(--foreground)]/50"
              style={{ fontSize: "clamp(13px, 0.95vw, 15px)" }}
            >
              {post.excerpt}
            </p>
          </div>
        </Link>
      </Reveal>
    </FadeAtTop>
  );
}

function Row({ post }: { post: Post }) {
  return (
    <FadeAtTop>
      <Reveal>
        <Link
          href={`/blog/${post.slug}`}
          className="group flex flex-col gap-5 border-t border-[var(--foreground)]/10 py-8 lg:flex-row lg:items-center lg:gap-10"
        >
          <div className="w-full flex-shrink-0 lg:w-[22rem]">
            <Cover post={post} sizes="(min-width: 1024px) 352px, 90vw" className="rounded-xl" />
          </div>
          <div className="flex flex-1 flex-col gap-3">
            <Meta post={post} />
            <h2
              className="font-bold leading-snug tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--main)]"
              style={{ fontSize: "clamp(18px, 1.7vw, 26px)" }}
            >
              {post.title}
            </h2>
            <p
              className="hidden line-clamp-2 font-medium leading-relaxed text-[var(--foreground)]/45 lg:block"
              style={{ fontSize: "clamp(12px, 0.9vw, 14px)" }}
            >
              {post.excerpt}
            </p>
          </div>
        </Link>
      </Reveal>
    </FadeAtTop>
  );
}

export default function BlogListClient() {
  const allPosts = posts as unknown as Post[];
  const first = allPosts[0];
  const rest = allPosts.slice(1);

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto w-[90%] py-32 lg:w-[78%]">
        <div className="flex flex-col gap-14">
          <FadeAtTop>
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
          </FadeAtTop>

          {first && <BigPost post={first} />}

          {rest.length > 0 && (
            <div className="flex flex-col">
              {rest.map((post) => (
                <Row key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}