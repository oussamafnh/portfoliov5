"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Caveat } from "next/font/google";
import posts from "../assets/blog.json";
import { TransitionStyle, useTransitionNav } from "../../components/page-transition";

type Post = {
  slug: string;
  title: string;
  date: string;
  coverImage?: string;
  tags: string[];
  readTime: string;
  excerpt: string;
};

const EASE = [0.16, 1, 0.3, 1] as const;
const LINE = "border-dashed border-[var(--foreground)]/25";
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });

const latest: Post[] = [...(posts as Post[])]
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 3);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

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
      className={`pointer-events-none absolute z-20 h-3 w-3 text-[var(--foreground)]/60 ${className}`}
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

function Card({ post, onGo }: { post: Post; onGo: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void }) {
  const href = `/blog/${post.slug}`;
  return (
    <li className={`min-w-0 border-t first:border-t-0 lg:border-t-0 lg:border-r lg:last:border-r-0 ${LINE}`}>
      <Link href={href} onClick={(e) => onGo(e, href)} className="group flex h-full flex-col outline-none">
        <div
          className={`relative aspect-[1/0.55] w-full overflow-hidden border-b bg-[var(--foreground)]/5 ${LINE}`}
          style={{ viewTransitionName: `cover-${post.slug}` }}
        >
          {post.coverImage && (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(min-width: 1024px) 340px, 100vw"
              className="object-cover object-top"
            />
          )}
        </div>

        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-8 lg:p-6">
          <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]/50">
            <span>{formatDate(post.date)}</span>
            <span className="h-[3px] w-[3px] rounded-full bg-[var(--secondary)]" />
            <span>{post.readTime}</span>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="line-clamp-2 text-[22px] font-medium leading-[1.3] tracking-tight text-[var(--foreground)]">
              {post.title}
            </h3>
            <p className="line-clamp-3 text-[14px] font-light leading-[1.8] text-[var(--foreground)]/65 sm:text-[15px]">
              {post.excerpt}
            </p>
          </div>

          <div className="mt-auto flex items-end justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium text-[var(--foreground)]/70">
              {post.tags.slice(0, 2).map((t, i) => (
                <span key={t} className="inline-flex items-center gap-2.5">
                  {i > 0 && <span className="h-[3px] w-[3px] rounded-full bg-[var(--secondary)]" />}
                  {t}
                </span>
              ))}
            </div>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)] transition-colors duration-300 group-hover:border-transparent group-hover:bg-[var(--blush)] group-hover:text-[var(--nav-item-active-text)]">
              <FlyArrow size={18} />
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

export default function Writing() {
  const go = useTransitionNav();

  return (
    <section id="writing" className={`relative border-b bg-[var(--background)] ${LINE}`}>
      <TransitionStyle />
      <div className={`relative mx-auto w-[calc(100%-1.5rem)] max-w-5xl border-x sm:w-[calc(100%-3rem)] ${LINE}`}>
        <Cross className="-bottom-[6.5px] -left-[6.5px]" />
        <Cross className="-bottom-[6.5px] -right-[6.5px]" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-start gap-3 px-5 pb-8 pt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-10 sm:pb-10 sm:pt-20"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--main)]">
            <span>06</span>
            <span>Writing</span>
          </div>
          <span className="flex items-center gap-1.5 text-[var(--secondary)]">
            <Hand className="-rotate-2 text-xl sm:text-2xl">fresh from the keyboard</Hand>
            <Sparkle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </span>
        </motion.div>

        <Block>
          <ul className="grid lg:grid-cols-3">
            {latest.map((p) => (
              <Card key={p.slug} post={p} onGo={go} />
            ))}
          </ul>
        </Block>

        <Block className="flex items-center justify-between gap-4 px-5 py-5 sm:px-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]/45">
            Latest {String(latest.length).padStart(2, "0")} articles
          </span>
          <Link
            href="/blog"
            onClick={(e) => go(e, "/blog")}
            className="group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-[var(--foreground)] pl-6 pr-1.5 text-[13px] font-medium text-[var(--background)] transition-colors duration-300 hover:bg-[var(--blush)] hover:text-[var(--nav-item-active-text)]"
          >
            View all articles
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)]">
              <FlyArrow size={16} />
            </span>
          </Link>
        </Block>
      </div>
    </section>
  );
}