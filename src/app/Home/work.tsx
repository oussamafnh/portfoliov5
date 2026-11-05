"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import projectsData from "../assets/projects.json";

const IMG_W = 320;
const IMG_MAX_H = 420;

type Project = {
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
};

const projects: Project[] = Array.isArray(projectsData)
  ? (projectsData as Project[])
  : [projectsData as Project];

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

function VisitButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex h-12 w-fit items-center gap-3 rounded-full bg-[var(--foreground)] pl-6 pr-2 text-[13px] font-medium text-[var(--background)] transition-colors duration-300 hover:bg-[var(--blush)] hover:text-[#131313]"
    >
      Visit website
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)]">
        <FlyArrow size={16} />
      </span>
    </Link>
  );
}

function ProjectRow({
  project, index, onHover, isAnyHovered, isHovered, onClick,
}: {
  project: Project;
  index: number;
  onHover: (i: number | null) => void;
  isAnyHovered: boolean;
  isHovered: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "0px 0px -60px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => {
        onHover(index);
        document.body.classList.add("project-hovered");
      }}
      onMouseLeave={() => {
        onHover(null);
        document.body.classList.remove("project-hovered");
      }}
      className="group relative"
    >
      <button
        onClick={onClick}
        className="grid w-full cursor-pointer grid-cols-[64px_1fr_auto] items-center gap-5 border-b border-[var(--foreground)]/10 py-6 text-left"
      >
        <motion.span
          className="font-mono text-[11px] tracking-[0.2em] text-[var(--foreground)]"
          animate={{ opacity: isAnyHovered ? (isHovered ? 0.7 : 0.15) : 0.35 }}
          transition={{ duration: 0.25 }}
        >
          {project.year}
        </motion.span>

        <motion.h3
          className="font-light leading-[1.02] tracking-tight"
          style={{ fontSize: "clamp(22px, 2.5vw, 38px)" }}
          animate={{
            x: isHovered ? 12 : 0,
            color: isHovered ? "var(--main)" : "var(--foreground)",
            opacity: isAnyHovered && !isHovered ? 0.2 : 1,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {project.title}
        </motion.h3>

        <div className="flex items-center gap-8">
          <motion.span
            className="hidden max-w-[16rem] text-right font-mono text-[9px] uppercase leading-[1.8] tracking-[0.15em] text-[var(--foreground)] xl:block"
            animate={{ opacity: isAnyHovered ? (isHovered ? 0.7 : 0.12) : 0.4 }}
            transition={{ duration: 0.25 }}
          >
            {project.tags.slice(0, 3).join("  /  ")}
          </motion.span>
          <motion.span
            className="flex h-10 w-10 items-center justify-center rounded-full border"
            animate={{
              backgroundColor: isHovered ? "var(--blush)" : "rgba(0,0,0,0)",
              borderColor: isHovered
                ? "var(--blush)"
                : "color-mix(in srgb, var(--foreground) 14%, transparent)",
              color: isHovered ? "#131313" : "var(--foreground)",
              opacity: isAnyHovered && !isHovered ? 0.2 : 1,
            }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <FlyArrow size={16} />
          </motion.span>
        </div>
      </button>

      <motion.div
        className="pointer-events-none absolute bottom-0 left-0 h-px bg-[var(--blush)]"
        animate={{ width: isHovered ? "100%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  );
}

function MobileProjectRow({
  project, index, onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "0px 0px -40px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        onClick={onClick}
        className="group flex w-full cursor-pointer items-end justify-between gap-5 border-b border-[var(--foreground)]/10 py-5 text-left transition-opacity duration-150 active:opacity-60"
      >
        <div className="flex min-w-0 flex-col gap-2">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--foreground)]/35">
            {project.year}
          </span>
          <span
            className="font-light leading-[1.02] tracking-tight text-[var(--foreground)]"
            style={{ fontSize: "clamp(22px, 6.5vw, 28px)" }}
          >
            {project.title}
          </span>
          <span className="block truncate whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--main)]">
            {project.tags.join("  /  ")}
          </span>
        </div>
        <span className="mb-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[var(--foreground)]/14 text-[var(--foreground)]">
          <FlyArrow size={16} />
        </span>
      </button>
    </motion.div>
  );
}

function MobileDrawer({ project, onClose }: { project: Project; onClose: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollYProgress = useMotionValue(0);
  const scaleY = scrollYProgress;

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const progress = scrollHeight === clientHeight ? 0 : scrollTop / (scrollHeight - clientHeight);
    scrollYProgress.set(progress);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div className="absolute inset-0 bg-[var(--foreground)]/30" onClick={onClose} />
      <motion.div
        className="relative z-10 flex flex-col rounded-t-2xl bg-[var(--background)]"
        style={{ maxHeight: "90vh" }}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 32, mass: 0.9 }}
      >
        <div className="flex flex-shrink-0 justify-center pb-1 pt-3">
          <div className="h-1 w-10 rounded-full bg-[var(--foreground)]/15" />
        </div>
        <div className="flex flex-shrink-0 items-center justify-between px-6 py-4">
          <h2 className="truncate text-[24px] font-light tracking-tight text-[var(--foreground)]">
            {project.title}
          </h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]/45"
          >
            <CloseIcon size={13} />
          </button>
        </div>
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto"
          style={{ scrollbarWidth: "none", overscrollBehavior: "contain" }}
        >
          {project.popupImage && (
            <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
              <Image src={project.popupImage} alt={project.title} fill className="object-cover object-top" />
            </div>
          )}
          <div className="flex flex-col gap-8 px-6 pb-12 pt-7">
            <p className="font-mono text-[9px] uppercase leading-[1.9] tracking-[0.15em] text-[var(--main)]">
              {project.tags.join("  /  ")}
            </p>
            <p className="text-[15px] font-light leading-[1.75] text-[var(--foreground)]/75">
              {project.description}
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-baseline gap-4">
                <span className="w-14 flex-shrink-0 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--foreground)]/35">Role</span>
                <span className="text-[14px] font-normal text-[var(--foreground)]/80">{project.role}</span>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="w-14 flex-shrink-0 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--foreground)]/35">Year</span>
                <span className="text-[14px] font-normal text-[var(--foreground)]/80">{project.year}</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--foreground)]/35">Highlights</span>
              <div className="flex flex-col gap-2.5">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-[9px] h-1 w-1 flex-shrink-0 rounded-full bg-[var(--blush)]" />
                    <span className="text-[13px] font-light leading-[1.7] text-[var(--foreground)]/65">{h}</span>
                  </div>
                ))}
              </div>
            </div>
            {project.website && project.website !== "#" && <VisitButton href={project.website} />}
          </div>
        </div>
        <div className="absolute right-4 top-1/2 z-30 -translate-y-1/2">
          <div className="relative overflow-hidden rounded-full" style={{ width: "3px", height: "60px", backgroundColor: "var(--foreground)", opacity: 0.12 }}>
            <motion.div className="absolute left-0 top-0 w-full origin-top rounded-full" style={{ backgroundColor: "var(--blush)", scaleY, height: "100%" }} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectModalWrapper({ project, onClose }: { project: Project; onClose: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollYProgress = useMotionValue(0);
  const scaleY = scrollYProgress;

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const progress = scrollHeight === clientHeight ? 0 : scrollTop / (scrollHeight - clientHeight);
    scrollYProgress.set(progress);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="absolute inset-0 bg-[var(--foreground)]/25"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="relative z-10"
        style={{ width: "90%", height: "90vh" }}
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 24 }}
        transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
      >
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex h-full w-full flex-col overflow-y-auto rounded-xl bg-[var(--background)]"
          style={{ scrollbarWidth: "none", overscrollBehavior: "contain" }}
        >
          <div className="sticky top-0 z-20 flex flex-shrink-0 items-center justify-between border-b border-[var(--foreground)]/8 bg-[var(--background)] px-10 py-5">
            <h2
              className="font-light tracking-tight text-[var(--foreground)]"
              style={{ fontSize: "clamp(24px, 2.6vw, 36px)" }}
            >
              {project.title}
            </h2>
            <button
              onClick={onClose}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]/45 transition-colors duration-200 hover:border-[var(--blush)] hover:text-[var(--main)]"
            >
              <CloseIcon size={14} />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            <div className="relative min-h-[300px] lg:min-h-0 lg:w-1/2">
              {project.popupImage && (
                <Image src={project.popupImage} alt={project.title} fill className="object-cover object-top" />
              )}
            </div>
            <div
              className="flex flex-col gap-10 overflow-y-auto p-12 lg:w-1/2"
              style={{ scrollbarWidth: "none", overscrollBehavior: "contain" }}
            >
              <p className="font-mono text-[10px] uppercase leading-[1.9] tracking-[0.15em] text-[var(--main)]">
                {project.tags.join("  /  ")}
              </p>
              <p
                className="font-light leading-[1.85] text-[var(--foreground)]/75"
                style={{ fontSize: "clamp(14px, 1.15vw, 16px)" }}
              >
                {project.description}
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-[var(--foreground)]/10 pt-8">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--foreground)]/35">Role</span>
                  <span className="text-[15px] font-normal text-[var(--foreground)]/80">{project.role}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--foreground)]/35">Year</span>
                  <span className="text-[15px] font-normal text-[var(--foreground)]/80">{project.year}</span>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--foreground)]/35">Highlights</span>
                <div className="flex flex-col gap-3">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="mt-[9px] h-1 w-1 flex-shrink-0 rounded-full bg-[var(--blush)]" />
                      <span className="text-[14px] font-light leading-[1.7] text-[var(--foreground)]/65">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
              {project.website && project.website !== "#" && <VisitButton href={project.website} />}
            </div>
          </div>
        </div>
        <div className="absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 lg:flex">
          <div className="relative overflow-hidden rounded-full" style={{ width: "3px", height: "80px", backgroundColor: "var(--foreground)", opacity: 0.15 }}>
            <motion.div
              className="absolute left-0 top-0 w-full origin-top rounded-full"
              style={{ backgroundColor: "var(--blush)", scaleY, height: "100%" }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(-9999);
  const y = useMotionValue(-9999);
  const sx = useSpring(x, { stiffness: 260, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 });

  useEffect(() => {
    if (!selectedProject) return;
    const html = document.documentElement;
    const body = document.body;
    const prev = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPadding: body.style.paddingRight,
    };
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      html.style.overflow = prev.htmlOverflow;
      body.style.overflow = prev.bodyOverflow;
      body.style.paddingRight = prev.bodyPadding;
    };
  }, [selectedProject]);

  useEffect(() => {
    return () => document.body.classList.remove("project-hovered");
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const offset = 24;
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      const goLeft = e.clientX + offset + IMG_W > window.innerWidth;
      const goUp = e.clientY + offset + IMG_MAX_H > window.innerHeight;
      x.set(goLeft ? localX - offset - IMG_W : localX + offset);
      y.set(goUp ? localY - offset - IMG_MAX_H : localY + offset);
    },
    [x, y]
  );

  return (
    <>
      <section id="work" className="relative min-h-screen bg-[var(--background)] pb-28 pt-24 lg:py-32">
        <div className="mx-auto w-[90%] lg:w-[78%]">

          <div
            ref={containerRef}
            className="relative hidden lg:block"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              setHoveredIndex(null);
              x.set(-9999);
              y.set(-9999);
              document.body.classList.remove("project-hovered");
            }}
          >
            <div className="border-t border-[var(--foreground)]/10">
              {projects.map((project, i) => (
                <ProjectRow
                  key={project.slug}
                  project={project}
                  index={i}
                  onHover={setHoveredIndex}
                  isAnyHovered={hoveredIndex !== null}
                  isHovered={hoveredIndex === i}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>

            <motion.div
              className="pointer-events-none absolute left-0 top-0 z-50"
              style={{ x: sx, y: sy, width: IMG_W, willChange: "transform" }}
            >
              <AnimatePresence mode="wait">
                {hoveredIndex !== null && projects[hoveredIndex] && (
                  <motion.div
                    key={projects[hoveredIndex].slug}
                    className="overflow-hidden rounded-lg"
                    initial={{ opacity: 0, scale: 0.92, clipPath: "inset(0 0 100% 0)" }}
                    animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={projects[hoveredIndex].image}
                      alt={projects[hoveredIndex].title}
                      width={IMG_W}
                      height={IMG_MAX_H}
                      className="block h-auto w-full object-cover object-top"
                      style={{ maxHeight: IMG_MAX_H }}
                      priority
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          <div className="border-t border-[var(--foreground)]/10 lg:hidden">
            {projects.map((project, i) => (
              <MobileProjectRow
                key={project.slug}
                project={project}
                index={i}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>

        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <div className="hidden lg:block">
            <ProjectModalWrapper project={selectedProject} onClose={() => setSelectedProject(null)} />
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <div className="lg:hidden">
            <MobileDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
          </div>
        )}
      </AnimatePresence>
    </>
  );
}