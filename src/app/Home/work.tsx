"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, useMotionValue, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import projectsData from "../assets/projects.json";

const IMG_W = 280;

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
        className="w-full flex items-center justify-between py-5 border-b border-[var(--foreground)]/10 cursor-pointer text-left"
      >
        <motion.div
          className="flex items-center gap-6"
          animate={{ x: isHovered ? 8 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <motion.span
            className="font-mono text-[11px] tracking-[0.15em] tabular-nums"
            animate={{
              color: isHovered ? "var(--main)" : "var(--foreground)",
              opacity: isAnyHovered && !isHovered ? 0.3 : isHovered ? 1 : 0.35,
            }}
            transition={{ duration: 0.2 }}
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>
          <motion.h3
            className="font-bold tracking-tight"
            style={{ fontSize: "clamp(18px, 2.2vw, 30px)" }}
            animate={{
              color: isHovered ? "var(--main)" : "var(--foreground)",
              opacity: isAnyHovered && !isHovered ? 0.3 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            {project.title}
          </motion.h3>
        </motion.div>
        <div className="flex items-center gap-8">
          <motion.div
            className="hidden md:flex items-center gap-2"
            animate={{ opacity: isAnyHovered && !isHovered ? 0.2 : isHovered ? 1 : 0.5 }}
            transition={{ duration: 0.2 }}
          >
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] tracking-widest uppercase px-2 py-1 rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]"
              >
                {tag}
              </span>
            ))}
          </motion.div>
          <motion.div
            className="flex items-center gap-3"
            animate={{ opacity: isAnyHovered && !isHovered ? 0.2 : 0.5 }}
            transition={{ duration: 0.2 }}
          >
            <span className="font-mono text-[12px] text-[var(--foreground)]">{project.year}</span>
            <motion.span
              animate={{
                x: isHovered ? 4 : 0,
                color: isHovered ? "var(--main)" : "var(--foreground)",
                opacity: isHovered ? 1 : 0.4,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" /><path d="M7 7h10v10" />
              </svg>
            </motion.span>
          </motion.div>
        </div>
      </button>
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
        className="w-full flex items-center justify-between py-4 border-b border-[var(--foreground)]/10 cursor-pointer text-left active:opacity-60 transition-opacity duration-150"
      >
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.15em] tabular-nums text-[var(--foreground)]/30">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="font-bold text-[16px] tracking-tight text-[var(--foreground)]">{project.title}</span>
            <span className="font-mono text-[10px] text-[var(--foreground)]/35">{project.year}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {project.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] tracking-widest uppercase px-2 py-1 rounded-full border border-[var(--foreground)]/10 text-[var(--foreground)]/40"
              >
                {tag}
              </span>
            ))}
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--foreground)]/25 flex-shrink-0">
            <path d="M7 17L17 7" /><path d="M7 7h10v10" />
          </svg>
        </div>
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
        className="relative z-10 bg-[var(--background)] rounded-t-3xl flex flex-col"
        style={{ maxHeight: "90vh" }}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 32, mass: 0.9 }}
      >
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 rounded-full bg-[var(--foreground)]/15" />
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--foreground)]/8 flex-shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="font-black uppercase tracking-tighter text-[var(--foreground)] text-[20px]">
              {project.title}
            </h2>
            {project.website && project.website !== "#" && (
              <Link
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-7 h-7 rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]/40"
                onClick={(e) => e.stopPropagation()}
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" /><path d="M7 7h10v10" />
                </svg>
              </Link>
            )}
          </div>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]/40 cursor-pointer"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18" /><path d="M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div ref={scrollRef} onScroll={handleScroll} className="overflow-y-auto flex-1" style={{ scrollbarWidth: "none" }}>
          {project.popupImage && (
            <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
              <Image src={project.popupImage} alt={project.title} fill className="object-cover object-top" />
            </div>
          )}
          <div className="flex flex-col gap-6 px-6 py-6 pb-10">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="font-mono text-[9px] tracking-widest uppercase px-3 py-1.5 rounded-full border border-[var(--main)]/30 text-[var(--main)]">
                  {tag}
                </span>
              ))}
            </div>
            <p className="font-light leading-relaxed text-[14px] text-[var(--foreground)]/70">{project.description}</p>
            <div className="flex gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--main)]">Role</span>
                <span className="font-medium text-[13px] text-[var(--foreground)]/70">{project.role}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--main)]">Year</span>
                <span className="font-medium text-[13px] text-[var(--foreground)]/70">{project.year}</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--main)]">Highlights</span>
              <div className="flex flex-col gap-2">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-1 h-1 rounded-full bg-[var(--main)] flex-shrink-0 mt-[6px]" />
                    <span className="font-light text-[13px] text-[var(--foreground)]/60 leading-relaxed">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-30">
          <div className="relative overflow-hidden rounded-full" style={{ width: "3px", height: "60px", backgroundColor: "var(--foreground)", opacity: 0.12 }}>
            <motion.div className="absolute top-0 left-0 w-full rounded-full origin-top" style={{ backgroundColor: "var(--main)", scaleY, height: "100%" }} />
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
          className="w-full h-full bg-[var(--background)] rounded-2xl overflow-y-auto flex flex-col"
          style={{ scrollbarWidth: "none" }}
        >
          <div className="sticky top-0 z-20 bg-[var(--background)] border-b border-[var(--foreground)]/8 px-10 py-5 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-4">
              <h2
                className="font-black uppercase tracking-tighter text-[var(--foreground)]"
                style={{ fontSize: "clamp(20px, 2.5vw, 32px)" }}
              >
                {project.title}
              </h2>
              {project.website && project.website !== "#" && (
                <Link
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-8 h-8 rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]/40 hover:text-[var(--main)] hover:border-[var(--main)]/40 transition-colors duration-200 flex-shrink-0"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7" /><path d="M7 7h10v10" />
                  </svg>
                </Link>
              )}
            </div>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-9 h-9 rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]/40 hover:text-[var(--main)] hover:border-[var(--main)]/40 transition-colors duration-200 cursor-pointer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18" /><path d="M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex flex-col lg:flex-row flex-1 min-h-0">
            <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-0">
              {project.popupImage && (
                <Image src={project.popupImage} alt={project.title} fill className="object-cover object-top" />
              )}
            </div>
            <div className="lg:w-1/2 flex flex-col gap-8 p-10 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              <div className="flex items-center gap-3 flex-wrap">
                {project.tags.map((tag) => (
                  <span key={tag} className="font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 rounded-full border border-[var(--main)]/30 text-[var(--main)]">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="font-light leading-relaxed text-[var(--foreground)]/70" style={{ fontSize: "clamp(13px, 1.1vw, 15px)" }}>
                {project.description}
              </p>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--main)]">Role</span>
                  <span className="font-medium text-[14px] text-[var(--foreground)]/70">{project.role}</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--main)]">Year</span>
                  <span className="font-medium text-[14px] text-[var(--foreground)]/70">{project.year}</span>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--main)]">Highlights</span>
                  <div className="flex flex-col gap-2.5">
                    {project.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="w-1 h-1 rounded-full bg-[var(--main)] flex-shrink-0 mt-[6px]" />
                        <span className="font-light text-[13px] text-[var(--foreground)]/60 leading-relaxed">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-30 hidden lg:flex">
          <div className="relative overflow-hidden rounded-full" style={{ width: "3px", height: "80px", backgroundColor: "var(--foreground)", opacity: 0.15 }}>
            <motion.div
              className="absolute top-0 left-0 w-full rounded-full origin-top"
              style={{ backgroundColor: "var(--main)", scaleY, height: "100%" }}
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
  const [cursorPos, setCursorPos] = useState({ x: -9999, y: -9999 });
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pendingEvent = useRef<{ clientX: number; clientY: number } | null>(null);

  const processMove = useCallback(() => {
    if (!pendingEvent.current || !containerRef.current) return;
    const { clientX, clientY } = pendingEvent.current;
    const rect = containerRef.current.getBoundingClientRect();
    const offset = 16;
    const imgH = 400;
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const goLeft = clientX + offset + IMG_W > window.innerWidth;
    const goUp = clientY + offset + imgH > window.innerHeight;
    setCursorPos({
      x: goLeft ? localX - offset - IMG_W : localX + offset,
      y: goUp ? localY - offset - imgH : localY + offset,
    });
    rafRef.current = null;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    pendingEvent.current = { clientX: e.clientX, clientY: e.clientY };
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(processMove);
    }
  }, [processMove]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <section id="work" className="relative min-h-screen bg-[var(--background)] py-32">
        <div className="w-[90%] lg:w-[78%] mx-auto">

          <div
            ref={containerRef}
            className="relative hidden lg:block"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              setHoveredIndex(null);
              setCursorPos({ x: -9999, y: -9999 });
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

            {hoveredIndex !== null && projects[hoveredIndex] && (
              <>

                <div
                  className="pointer-events-none absolute z-50 rounded-lg overflow-hidden"
                  style={{
                    width: IMG_W,
                    left: 0,
                    top: 0,
                    transform: `translate(${cursorPos.x}px, ${cursorPos.y}px)`,
                    willChange: "transform",
                  }}
                >
                  <Image
                    src={projects[hoveredIndex].image}
                    alt={projects[hoveredIndex].title}
                    width={IMG_W}
                    height={400}
                    className="w-full h-auto object-cover object-top block"
                    style={{ maxHeight: 400 }}
                    priority
                  />
                </div>
              </>
            )}
          </div>

          <div className="lg:hidden border-t border-[var(--foreground)]/10">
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