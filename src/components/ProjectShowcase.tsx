"use client";

import { useState, useEffect } from "react";
import { motion, useDragControls, AnimatePresence } from "framer-motion";
import { Caveat } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

export type Category = "work" | "fun";

export type Project = {
  slug: string;
  title: string;
  website: string;
  year: string;
  tags: string[];
  role: string;
  highlights: string[];
  description: string;
  image: string;
  popupImage: string;
  category: Category;
};

const EASE = [0.16, 1, 0.3, 1] as const;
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

function CloseIcon({ size = 14 }: { size?: number }) {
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
    >
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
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

function Cross({ className, mid = false, extra = "" }: { className: string; mid?: boolean; extra?: string }) {
  const top = className.includes("-top-");
  const left = className.includes("-left-");
  if (mid) {
    return (
      <span
        aria-hidden
        className={`pointer-events-none absolute z-20 block h-[13px] w-[13px] ${
          left ? "-left-px" : "-right-px"
        } -top-[7px] ${extra}`}
      >
        <span className={`absolute inset-y-0 w-px bg-main ${left ? "left-0" : "right-0"}`} />
        <span className="absolute top-[6px] h-px w-full bg-main" />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-20 block h-3 w-3 border-main ${
        top ? "-top-px border-t" : "-bottom-px border-b"
      } ${left ? "-left-px border-l" : "-right-px border-r"}`}
    />
  );
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  return desktop;
}

function TagChips({ tags, size = "md", limit, accent = false }: { tags: string[]; size?: "sm" | "md"; limit?: number; accent?: boolean }) {
  const list = limit ? tags.slice(0, limit) : tags;
  const text = size === "sm" ? "text-[12px]" : "text-[13px]";
  return (
    <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 font-medium ${accent ? "text-main" : "text-foreground/70"} ${text}`}>
      {list.map((t, i) => (
        <span key={t} className="inline-flex items-center gap-2.5">
          {i > 0 && <span className={`h-[3px] w-[3px] rounded-full ${accent ? "bg-main" : "bg-secondary"}`} />}
          {t}
        </span>
      ))}
    </div>
  );
}

function VisitButton({ href, full = false }: { href: string; full?: boolean }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex h-12 items-center gap-2.5 rounded-full ${
        full ? "w-full justify-between" : "w-fit"
      } bg-foreground pl-6 pr-1.5 text-[13px] font-medium text-background transition-colors duration-300 hover:bg-blush hover:text-[var(--nav-item-active-text)]`}
    >
      Visit website
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground">
        <FlyArrow size={16} />
      </span>
    </Link>
  );
}

function Item({ project, latest, onOpen }: { project: Project; latest: boolean; onOpen: () => void }) {
  const latestNote = (
    <span className="ml-auto flex shrink-0 items-center gap-1 normal-case tracking-normal text-secondary">
      <Hand className="-rotate-3 text-xl">latest</Hand>
      <Sparkle className="h-3.5 w-3.5" />
    </span>
  );

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`group relative min-w-0 border-t first:border-t-0 first:[&>span]:hidden transition-colors duration-500 hover:bg-foreground/[0.03] ${LINE}`}
    >
      <Cross mid className="-left-[6.5px] -top-[6.5px]" />
      <Cross mid className="-right-[6.5px] -top-[6.5px]" />
      <button
        onClick={onOpen}
        className="flex w-full cursor-pointer flex-col gap-4 p-3 text-left outline-none sm:flex-row sm:items-center sm:gap-8"
      >
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border border-solid border-foreground/25 bg-foreground/5 sm:aspect-auto sm:h-44 sm:w-80">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 640px) 320px, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2.5 px-1 pb-1 sm:p-0">
          <div className="flex min-w-0 items-center gap-3">
            <h3
              className="min-w-0 truncate font-medium leading-[1.3] tracking-tight text-foreground transition-colors duration-300 group-hover:text-main"
              style={{ fontSize: "clamp(20px, 2.2vw, 28px)" }}
            >
              {project.title}
            </h3>
            {latest && latestNote}
          </div>
          <div className="sm:max-md:hidden">
            <TagChips tags={project.tags} size="sm" limit={4} accent />
          </div>
          <div className="flex items-center gap-2.5 text-[12px] font-medium text-foreground/70">
            <span>{project.year}</span>
            <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-secondary" />
            <span className="truncate">{project.role}</span>
          </div>
        </div>

        <span className="flex w-full items-center justify-between px-1 pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground sm:hidden">
          View project
          <FlyArrow size={16} />
        </span>

        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-colors duration-300 group-hover:border-transparent group-hover:bg-blush group-hover:text-[var(--nav-item-active-text)] sm:flex">
          <FlyArrow size={18} />
        </span>
      </button>
    </motion.li>
  );
}

function Detail({ project, desktop, onClose }: { project: Project; desktop: boolean; onClose: () => void }) {
  const controls = useDragControls();
  const label = "font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/45";
  const hideScroll = "[&::-webkit-scrollbar]:hidden";
  const hasLink = project.website && project.website !== "#";

  const panel = desktop
    ? {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 12 },
        transition: { duration: 0.4, ease: EASE },
      }
    : {
        initial: { y: "100%" },
        animate: { y: 0 },
        exit: { y: "100%" },
        transition: { type: "spring" as const, stiffness: 320, damping: 34, mass: 0.9 },
      };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center lg:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[3px]" onClick={onClose} />

      <motion.div
        {...panel}
        drag={desktop ? false : "y"}
        dragControls={controls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120 || info.velocity.y > 600) onClose();
        }}
        className="relative z-10 flex h-[90vh] w-full flex-col border border-solid border-foreground/25 bg-background lg:h-[min(760px,88vh)] lg:w-[min(1120px,92vw)]"
      >
        <div
          className={`flex-shrink-0 touch-none select-none border-b ${LINE}`}
          onPointerDown={(e) => !desktop && controls.start(e)}
        >
          {!desktop && (
            <div className="flex justify-center pt-3">
              <div className="h-1 w-10 rounded-full bg-foreground/20" />
            </div>
          )}
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <span className={label}>{project.year}</span>
            <button
              onClick={onClose}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label="Close"
              className="flex cursor-pointer items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:text-main"
            >
              Close <CloseIcon size={14} />
            </button>
          </div>
        </div>

        {desktop ? (
          <div
            className={`flex min-h-0 flex-1 flex-col overflow-y-auto lg:grid lg:grid-cols-[40%_minmax(0,1fr)] lg:overflow-hidden ${hideScroll}`}
            style={{ scrollbarWidth: "none", overscrollBehavior: "contain" }}
          >
            <div className={`flex min-w-0 flex-col border-b lg:min-h-0 lg:border-b-0 lg:border-r ${LINE}`}>
              <div
                className={`relative aspect-[1/0.55] w-full flex-shrink-0 overflow-y-auto overflow-x-hidden border-b bg-foreground/5 ${LINE} ${hideScroll}`}
                style={{ scrollbarWidth: "none", overscrollBehavior: "contain" }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  width={0}
                  height={0}
                  sizes="(min-width: 1024px) 450px, 100vw"
                  priority
                  className="block h-auto w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-6 p-5 sm:p-8">
                <div className="flex flex-col gap-2">
                  <span className={label}>Role</span>
                  <span className="text-[14px] font-medium text-foreground sm:text-[15px]">{project.role}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className={label}>Year</span>
                  <span className="text-[14px] font-medium text-foreground sm:text-[15px]">{project.year}</span>
                </div>
              </div>
            </div>

            <div
              className={`flex min-w-0 flex-col gap-8 p-5 sm:p-8 lg:min-h-0 lg:overflow-y-auto lg:p-10 ${hideScroll}`}
              style={{ scrollbarWidth: "none", overscrollBehavior: "contain" }}
            >
              <div className="flex flex-col gap-4">
                <h2
                  className="font-black leading-none tracking-tight text-foreground"
                  style={{ fontSize: "clamp(28px, 4vw, 42px)" }}
                >
                  {project.title}
                </h2>
                <TagChips tags={project.tags} />
              </div>

              <p className="text-[14px] font-light leading-[1.8] text-foreground/65 sm:text-[15px]">
                {project.description}
              </p>

              {project.highlights.length > 0 && (
                <div className="flex flex-col gap-3">
                  <span className={label}>Highlights</span>
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="mt-[11px] h-1 w-1 flex-shrink-0 rounded-full bg-secondary" />
                      <span className="text-[14px] font-light leading-[1.8] text-foreground/65">{h}</span>
                    </div>
                  ))}
                </div>
              )}

              {hasLink && (
                <div className="lg:mt-auto">
                  <VisitButton href={project.website} />
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            <div
              className={`flex min-h-0 flex-1 flex-col overflow-y-auto ${hideScroll}`}
              style={{ scrollbarWidth: "none", overscrollBehavior: "contain" }}
            >
              <div className={`relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b bg-foreground/5 ${LINE}`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="100vw"
                  priority
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-col gap-5 p-5">
                <div className="flex flex-col gap-3">
                  <h2
                    className="font-black leading-none tracking-tight text-foreground"
                    style={{ fontSize: "clamp(26px, 7vw, 34px)" }}
                  >
                    {project.title}
                  </h2>
                  <TagChips tags={project.tags} />
                </div>

                <div className={`flex gap-8 border-y py-4 ${LINE}`}>
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <span className={label}>Role</span>
                    <span className="text-[14px] font-medium text-foreground">{project.role}</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className={label}>Year</span>
                    <span className="text-[14px] font-medium text-foreground">{project.year}</span>
                  </div>
                </div>

                <p className="text-[14px] font-light leading-[1.8] text-foreground/65">{project.description}</p>

                {project.highlights.length > 0 && (
                  <div className="flex flex-col gap-3">
                    <span className={label}>Highlights</span>
                    {project.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="mt-[11px] h-1 w-1 flex-shrink-0 rounded-full bg-secondary" />
                        <span className="text-[14px] font-light leading-[1.8] text-foreground/65">{h}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {hasLink && (
              <div className={`shrink-0 border-t p-4 pb-[max(1rem,env(safe-area-inset-bottom))] ${LINE}`}>
                <VisitButton href={project.website} full />
              </div>
            )}
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function ProjectShowcase({
  id = "work",
  projects,
}: {
  id?: string;
  title?: string;
  projects: Project[];
}) {
  const [selected, setSelected] = useState<Project | null>(null);
  const isDesktop = useIsDesktop();

  useEffect(() => {
    if (!selected) return;
    const html = document.documentElement;
    const body = document.body;
    const prev = { h: html.style.overflow, b: body.style.overflow, p: body.style.paddingRight };
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev.h;
      body.style.overflow = prev.b;
      body.style.paddingRight = prev.p;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      <section id={id} className={`relative border-b bg-background ${LINE}`}>
        <div
          className={`relative mx-auto w-[calc(100%-1.5rem)] max-w-5xl border-x sm:w-[calc(100%-3rem)] ${LINE}`}
        >
          <Cross className="-left-[6.5px] -top-[6.5px]" />
          <Cross className="-right-[6.5px] -top-[6.5px]" />
          <Cross className="-bottom-[6.5px] -left-[6.5px]" />
          <Cross className="-bottom-[6.5px] -right-[6.5px]" />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex items-center justify-between gap-3 px-5 pb-8 pt-14 sm:gap-4 sm:px-10 sm:pb-10 sm:pt-20"
          >
            <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-main">
              <span>03</span>
              <span>Projects</span>
            </div>
            <span className="flex min-w-0 items-center gap-1.5 text-secondary">
              <Hand className="-rotate-2 text-[15px] sm:text-2xl">some projects I&apos;ve been part of</Hand>
              <Sparkle className="hidden h-3.5 w-3.5 sm:block sm:h-4 sm:w-4" />
            </span>
          </motion.div>

          <ul>
            {projects.map((p, i) => (
              <Item key={p.slug} project={p} latest={i === 0} onOpen={() => setSelected(p)} />
            ))}
          </ul>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <Detail
            key={isDesktop ? "desktop" : "mobile"}
            project={selected}
            desktop={isDesktop}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}