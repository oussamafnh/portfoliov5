"use client";

import Link from "next/link";
import Image from "next/image";
import { Caveat } from "next/font/google";
import posts from "../assets/blog.json";
import { TransitionReady, TransitionStyle, useTransitionNav } from "../../components/page-transition";

type Post = {
  slug: string;
  title: string;
  date: string;
  coverImage?: string;
  tags: string[];
  readTime: string;
  excerpt: string;
};

const LINE = "border-dashed border-foreground/25";
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });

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

function TagChips({ tags, limit }: { tags: string[]; limit?: number }) {
  const list = limit ? tags.slice(0, limit) : tags;
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium text-foreground/70">
      {list.map((t, i) => (
        <span key={t} className="inline-flex items-center gap-2.5">
          {i > 0 && <span className="h-[3px] w-[3px] rounded-full bg-secondary" />}
          {t}
        </span>
      ))}
    </div>
  );
}

function Row({ post, latest }: { post: Post; latest: boolean }) {
  const go = useTransitionNav();
  const latestNote = (
    <span className="flex items-center gap-1 normal-case tracking-normal text-secondary">
      <Hand className="-rotate-3 text-xl">latest</Hand>
      <Sparkle className="h-3.5 w-3.5" />
    </span>
  );

  return (
    <li className={`group relative min-w-0 border-t ${LINE}`}>
      <Cross className="-left-[6.5px] -top-[5.5px]" />
      <Cross className="-right-[6.5px] -top-[5.5px]" />
      <Link
        href={`/blog/${post.slug}`}
        onClick={(e) => go(e, `/blog/${post.slug}`)}
        className="grid w-full grid-cols-[40%_minmax(0,1fr)] outline-none"
      >
        <div className={`border-r ${LINE}`}>
          <div
            className="relative aspect-[1/0.55] w-full overflow-hidden bg-foreground/5"
            style={{ viewTransitionName: `cover-${post.slug}` }}
          >
            {post.coverImage && (
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                sizes="(min-width: 1024px) 410px, 40vw"
                className="object-cover object-top"
              />
            )}
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="flex gap-4 p-4 sm:p-8 lg:absolute lg:inset-0 lg:p-6">
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 lg:gap-2">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/50">
                <span>
                  {formatDate(post.date)} · {post.readTime}
                </span>
                {latest && <span className="lg:hidden">{latestNote}</span>}
              </div>

              <div className="flex min-w-0 flex-col gap-2 lg:gap-1.5">
                <h2
                  className="font-medium leading-[1.3] tracking-tight text-foreground transition-colors duration-300 group-hover:text-main lg:truncate"
                  style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}
                >
                  {post.title}
                </h2>
                <TagChips tags={post.tags} limit={3} />
                <p className="line-clamp-2 text-[14px] font-light leading-[1.8] text-foreground/65 sm:text-[15px]">
                  {post.excerpt}
                </p>
              </div>

              <span className="inline-flex h-11 w-fit items-center gap-2.5 rounded-full bg-foreground pl-5 pr-1.5 text-[13px] font-medium text-background transition-colors duration-300 group-hover:bg-blush group-hover:text-[var(--nav-item-active-text)] lg:hidden">
                Read article
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background text-foreground">
                  <FlyArrow size={16} />
                </span>
              </span>
            </div>

            <div className="hidden shrink-0 flex-col items-end justify-between lg:flex">
              {latest ? latestNote : <span />}
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-colors duration-300 group-hover:border-transparent group-hover:bg-blush group-hover:text-[var(--nav-item-active-text)]">
                <FlyArrow size={18} />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
}

export default function BlogListClient() {
  const allPosts = posts as unknown as Post[];
  const latest = allPosts[0];

  return (
    <main className="min-h-screen bg-background">
      <TransitionStyle />
      <TransitionReady />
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

          <div className="flex flex-col gap-8 px-5 pb-10 pt-14 sm:px-10 sm:pb-14 sm:pt-20 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-main">
                <span>Blog</span>
              </div>
              <h1 className="text-[clamp(28px,4vw,42px)] font-black leading-none tracking-tight text-foreground">
                Thoughts &amp; <span className="text-main">notes.</span>
              </h1>
              <p className="max-w-xl text-[14px] font-light leading-[1.8] text-foreground/65 sm:text-[15px]">
                Writing on software engineering, web development, and building things.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:items-end">
              <span className="hidden items-center gap-1.5 text-secondary lg:flex">
                <Hand className="-rotate-2 text-3xl">fresh from the keyboard</Hand>
                <Sparkle className="h-5 w-5" />
              </span>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-foreground/50">
                <span className="inline-flex items-center gap-1.5">
                  <span className="font-semibold tabular-nums text-foreground">
                    {String(allPosts.length).padStart(2, "0")}
                  </span>
                  Articles
                </span>
                {latest && (
                  <span className="inline-flex items-center gap-1.5">
                    Latest
                    <span className="font-semibold text-foreground">{formatDate(latest.date)}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <ul>
            {allPosts.map((post, i) => (
              <Row key={post.slug} post={post} latest={i === 0} />
            ))}
          </ul>

          <Block className="flex items-center justify-center py-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/30">
              Oussama Fannah &copy; 2026
            </span>
          </Block>
        </div>
      </section>
    </main>
  );
}