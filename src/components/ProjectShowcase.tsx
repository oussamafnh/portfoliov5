"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useDragControls,
  AnimatePresence,
} from "framer-motion";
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

/* ---------------------------------- icons --------------------------------- */

function ArrowIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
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
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

/* --------------------------------- helpers -------------------------------- */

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

function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    progress.set(max <= 0 ? 0 : el.scrollTop / max);
  };
  return { ref, progress, onScroll };
}

/** Slides each word up out of a mask, staggered.
 *  The mask (overflow-hidden) is what is observed, so the translated child can't hide itself from the observer. */
function RevealWords({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block overflow-hidden pb-[0.08em] align-bottom"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.08 }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </motion.span>
      ))}
    </>
  );
}

/** Plain-text tags separated by small dots */
function TagChips({ tags, size = "md", limit }: { tags: string[]; size?: "sm" | "md"; limit?: number }) {
  const list = limit ? tags.slice(0, limit) : tags;
  const text = size === "sm" ? "text-[12px]" : "text-[13px]";
  return (
    <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 font-medium text-[var(--foreground)]/70 ${text}`}>
      {list.map((t, i) => (
        <span key={t} className="inline-flex items-center gap-2.5">
          {i > 0 && <span className="h-[3px] w-[3px] rounded-full bg-[var(--blush)]" />}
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
      className={`group inline-flex h-12 items-center gap-3 rounded-full ${full ? "w-full justify-between" : "w-fit"} bg-[var(--foreground)] pl-6 pr-2 text-[13px] font-medium text-[var(--background)] transition-colors duration-300 hover:bg-[var(--blush)] hover:text-[#131313]`}
    >
      Visit website
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)]">
        <FlyArrow size={16} />
      </span>
    </Link>
  );
}

/* ----------------------------------- card ---------------------------------- */

function Row({
  project, index, total, onClick, onHover,
}: { project: Project; index: number; total: number; onClick: () => void; onHover: (slug: string | null) => void }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
      className="group relative"
      onMouseEnter={() => onHover(project.slug)}
      onMouseLeave={() => onHover(null)}
    >
      <motion.div
        className="absolute left-0 top-0 h-px w-full origin-left bg-[var(--foreground)]/20"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <button
        onClick={onClick}
        className="grid w-full cursor-pointer grid-cols-[88px_1fr_auto] items-center gap-x-5 py-5 text-left outline-none lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)_90px_44px] lg:gap-x-8 lg:py-7"
      >
        {/* mobile thumbnail (desktop uses the floating preview) */}
        <div className="relative aspect-[1/0.56] w-full overflow-hidden rounded-sm bg-[var(--foreground)]/5 lg:hidden">
          <Image src={project.image} alt={project.title} fill sizes="88px" className="object-cover object-top" />
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <h3
            className="min-w-0 font-medium leading-[1.05] tracking-tight text-[var(--foreground)]"
            style={{ fontSize: "clamp(20px, 2.6vw, 42px)" }}
          >
            <span className="inline-block max-w-full truncate align-top">{project.title}</span>
          </h3>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]/70 lg:hidden">
            {project.year}
          </span>
        </div>

        <div className="hidden lg:block">
          <TagChips tags={project.tags} size="sm" limit={3} />
        </div>

        <span className="hidden text-right font-mono text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]/80 lg:block">
          {project.year}
        </span>

        <span className="flex h-11 w-11 items-center justify-center justify-self-end rounded-full bg-[var(--foreground)]/[0.08] text-[var(--foreground)] transition-colors duration-300 group-hover:bg-[var(--blush)] group-hover:text-[#131313]">
          <FlyArrow size={18} />
        </span>
      </button>
    </motion.li>
  );
}

/** Image that floats beside the cursor. Every project has its own layer (crossfaded), and the layer
 *  carries the shared layoutId so the clicked image grows into the modal. Same aspect as the modal image. */
function CursorPreview({ projects, hovered }: { projects: Project[]; hovered: string | null }) {
  const spring = { stiffness: 260, damping: 32, mass: 0.5 };
  const sx = useSpring(-1000, spring);
  const sy = useSpring(-1000, spring);
  const side = useSpring(32, spring); // horizontal offset, eases when flipping to the other side
  const W = 380;

  useEffect(() => {
    let first = true;
    const move = (e: MouseEvent) => {
      const flip = e.clientX > window.innerWidth - W - 60;
      side.set(flip ? -W - 32 : 32);
      if (first) {
        first = false;
        sx.jump(e.clientX);
        sy.jump(e.clientY);
        side.jump(flip ? -W - 32 : 32);
      } else {
        sx.set(e.clientX);
        sy.set(e.clientY);
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [sx, sy, side]);

  const x = useTransform([sx, side] as const, ([a, b]: number[]) => a + b);
  const y = useTransform(sy, (v) => v - (W * 0.56) / 2);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block"
      style={{ x, y, width: W, height: W * 0.56 }}
    >
      {projects.map((p) => (
        <motion.div
          key={p.slug}
          layoutId={`proj-img-${p.slug}`}
          animate={{ opacity: hovered === p.slug ? 1 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut", layout: { duration: 0.9, ease: EASE } }}
          className="absolute inset-0 overflow-hidden rounded-sm bg-[var(--foreground)]/5"
        >
          <Image src={p.image} alt={p.title} fill sizes="380px" className="object-cover object-top" />
        </motion.div>
      ))}
    </motion.div>
  );
}

/* --------------------------------- mobile drawer -------------------------------- */
/* Bottom sheet: drag the handle/header down to dismiss, tap the backdrop or Close.
   Same visual language as the desktop modal. */

function MobileDrawer({ project, index, total, onClose }: { project: Project; index: number; total: number; onClose: () => void }) {
  const controls = useDragControls();
  const label = "font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--foreground)]/45";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* dark backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[3px]" onClick={onClose} />

      <motion.div
        className="relative z-10 flex flex-col rounded-t-2xl bg-[var(--background)]"
        style={{ height: "90vh" }}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34, mass: 0.9 }}
        drag="y"
        dragControls={controls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120 || info.velocity.y > 600) onClose();
        }}
      >
        {/* drag zone: handle + header */}
        <div
          className="flex-shrink-0 touch-none select-none"
          onPointerDown={(e) => controls.start(e)}
        >
          <div className="flex justify-center pb-2 pt-3">
            <div className="h-1 w-10 rounded-full bg-[var(--foreground)]/20" />
          </div>
          <div className="flex items-center justify-between px-6 pb-4 pt-1">
            <span className="font-mono text-[13px] font-semibold tracking-[0.2em] text-[var(--foreground)]/80">
              {String(index + 1).padStart(2, "0")} <span className="text-[var(--foreground)]/35">/ {String(total).padStart(2, "0")}</span>
            </span>
            <button
              onClick={onClose}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label="Close"
              className="flex cursor-pointer items-center gap-3 font-mono text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]"
            >
              Close <CloseIcon size={16} />
            </button>
          </div>
        </div>

        {/* scrollable body (scrollbar hidden) */}
        <div
          className="flex-1 overflow-y-auto px-4 pb-10 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none", overscrollBehavior: "contain" }}
        >
          {/* image: scrollable inside its frame */}
          <div
            className="relative aspect-[1/0.56] w-full overflow-y-auto overflow-x-hidden rounded-sm bg-[var(--foreground)]/5 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none", overscrollBehavior: "contain" }}
          >
            <Image src={project.image} alt={project.title} width={0} height={0} sizes="100vw" priority className="block h-auto w-full" />
          </div>

          <div className="flex flex-col gap-8 px-2 pt-8">
            <div className="flex flex-col gap-4">
              <h2 className="font-medium leading-[1] tracking-tight text-[var(--foreground)]" style={{ fontSize: "clamp(30px, 9vw, 44px)" }}>
                {project.title}
              </h2>
              <TagChips tags={project.tags} />
            </div>

            <p className="text-[15px] font-normal leading-[1.7] text-[var(--foreground)]/80">{project.description}</p>

            <div className="grid grid-cols-[3fr_1fr] gap-6">
              <div className="flex flex-col gap-2">
                <span className={label}>Role</span>
                <span className="text-[15px] font-medium text-[var(--foreground)]">{project.role}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className={label}>Year</span>
                <span className="text-[15px] font-medium text-[var(--foreground)]">{project.year}</span>
              </div>
            </div>

            {project.highlights.length > 0 && (
              <div className="flex flex-col gap-3">
                <span className={label}>Highlights</span>
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-[9px] h-1 w-1 flex-shrink-0 rounded-full bg-[var(--blush)]" />
                    <span className="text-[14px] font-normal leading-[1.65] text-[var(--foreground)]/70">{h}</span>
                  </div>
                ))}
              </div>
            )}

            {project.website && project.website !== "#" && <VisitButton href={project.website} full />}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* --------------------------------- desktop detail -------------------------------- */
/* Compact modal over a dark backdrop. The clicked card's image (shared layoutId) grows into the
   modal, then the text rises in. Everything fits on one screen: no scrolling. */

function DesktopDetail({ project, index, total, onClose }: { project: Project; index: number; total: number; onClose: () => void }) {
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  });

  const label = "font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--foreground)]/45";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}
    >
      {/* dark backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-[3px]"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      />

      {/* wrapper is static so the shared image can fly into it without ancestor transforms */}
      <div className="relative w-[min(1180px,90vw)]" style={{ maxHeight: "90vh" }}>
        <motion.div
          className="absolute inset-0 rounded-lg bg-[var(--background)]"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.6, ease: EASE }}
        />

        <div className="relative grid grid-cols-[0.8fr_1.2fr] overflow-hidden rounded-lg">
          {/* LEFT: text */}
          <div className="flex flex-col gap-8 p-10">
            <motion.div {...rise(0.5)} className="flex items-center justify-between">
              <span className="font-mono text-[13px] font-semibold tracking-[0.2em] text-[var(--foreground)]/80">
                {String(index + 1).padStart(2, "0")} <span className="text-[var(--foreground)]/35">/ {String(total).padStart(2, "0")}</span>
              </span>
              <button
                onClick={onClose}
                aria-label="Close"
                className="flex cursor-pointer items-center gap-3 font-mono text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground)] transition-colors duration-300 hover:text-[var(--main)]"
              >
                Close <CloseIcon size={16} />
              </button>
            </motion.div>

            <div className="flex flex-col gap-4">
              <motion.h2
                {...rise(0.5)}
                className="font-medium leading-[1] tracking-tight text-[var(--foreground)]"
                style={{ fontSize: "clamp(28px, 3vw, 46px)" }}
              >
                {project.title}
              </motion.h2>
              <motion.div {...rise(0.6)}>
                <TagChips tags={project.tags} />
              </motion.div>
            </div>

            <motion.p {...rise(0.65)} className="line-clamp-6 text-[15px] font-normal leading-[1.7] text-[var(--foreground)]/75">
              {project.description}
            </motion.p>

            {project.website && project.website !== "#" && (
              <motion.div {...rise(0.7)} className="mt-auto">
                <VisitButton href={project.website} full />
              </motion.div>
            )}
          </div>

          {/* RIGHT: image on top, details underneath */}
          <div className="flex flex-col p-4 pl-0">
            <motion.div
              layoutId={`proj-img-${project.slug}`}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              transition={{ layout: { duration: 0.9, ease: EASE } }}
              className="relative aspect-[1/0.56] w-full flex-shrink-0 overflow-y-auto overflow-x-hidden rounded-sm bg-[var(--foreground)]/5 [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none", overscrollBehavior: "contain" }}
            >
              {/* natural height: the frame crops it, and you can scroll through the whole image */}
              <Image
                src={project.image}
                alt={project.title}
                width={0}
                height={0}
                sizes="55vw"
                priority
                className="block h-auto w-full"
              />
            </motion.div>

            <motion.div {...rise(0.65)} className="grid grid-cols-[auto_1fr] gap-x-14 gap-y-6 px-4 pb-4 pt-8">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className={label}>Role</span>
                  <span className="text-[15px] font-medium text-[var(--foreground)]">{project.role}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className={label}>Year</span>
                  <span className="text-[15px] font-medium text-[var(--foreground)]">{project.year}</span>
                </div>
              </div>

              {project.highlights.length > 0 && (
                <div className="flex flex-col gap-3">
                  <span className={label}>Highlights</span>
                  {project.highlights.slice(0, 3).map((h, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="mt-[9px] h-1 w-1 flex-shrink-0 rounded-full bg-[var(--blush)]" />
                      <span className="line-clamp-2 text-[14px] font-medium leading-[1.6] text-[var(--foreground)]/70">{h}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* --------------------------------- section -------------------------------- */

export default function ProjectShowcase({
  id = "work",
  title = "Projects",
  projects,
}: {
  id?: string;
  title?: string;
  projects: Project[];
}) {
  const [selected, setSelected] = useState<Project | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [previewOn, setPreviewOn] = useState(true); // off while the modal is open/closing so nothing flies back
  const isDesktop = useIsDesktop();

  const visible = projects;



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

  // make sure a stale class from a previous version never lingers
  useEffect(() => { document.body.classList.remove("project-hovered"); }, []);

  return (
    <>
      <section id={id} className="relative bg-[var(--background)] pb-28 pt-24 lg:py-32">
        <div className="mx-auto w-[90%] lg:w-[78%]">
          <header className="mb-12 flex items-end justify-between lg:mb-16">
            <h2
              className="font-medium leading-[0.95] tracking-tight text-[var(--foreground)]"
              style={{ fontSize: "clamp(44px, 6vw, 96px)" }}
              aria-label={title}
            >
              <RevealWords text={title} />
            </h2>
            <span className="mb-2 font-mono text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]/80">
              {String(visible.length).padStart(2, "0")} <span className="text-[var(--foreground)]/35">Projects</span>
            </span>
          </header>

          <ul>
            {visible.map((p, i) => (
              <Row key={p.slug} project={p} index={i} total={visible.length} onClick={() => { setHovered(null); setPreviewOn(false); setSelected(p); }} onHover={setHovered} />
            ))}
            <li className="h-px w-full bg-[var(--foreground)]/20" />
          </ul>
        </div>
      </section>

      {isDesktop && previewOn && !selected && <CursorPreview projects={visible} hovered={hovered} />}

      <AnimatePresence onExitComplete={() => setPreviewOn(true)}>
        {selected && isDesktop && (
          <DesktopDetail
            key="desktop-detail"
            project={selected}
            index={Math.max(0, visible.findIndex((p) => p.slug === selected.slug))}
            total={visible.length}
            onClose={() => setSelected(null)}
          />
        )}
        {selected && !isDesktop && (
          <MobileDrawer
            key="mobile-drawer"
            project={selected}
            index={Math.max(0, visible.findIndex((p) => p.slug === selected.slug))}
            total={visible.length}
            onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </>
  );
}