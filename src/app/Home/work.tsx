"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

const IMG_W = 280;
const IMG_H = 180;

const projects = [
    {
        title: "Portfolio V1",
        year: "2022",
        tags: ["Next.js", "Tailwind"],
        url: "#",
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
    },
    {
        title: "E-Commerce Platform",
        year: "2023",
        tags: ["React", "Node.js", "MongoDB"],
        url: "#",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&q=80",
    },
    {
        title: "SaaS Dashboard",
        year: "2023",
        tags: ["Next.js", "Prisma", "MySQL"],
        url: "#",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    },
    {
        title: "Real Estate App",
        year: "2023",
        tags: ["React", "Express", "MongoDB"],
        url: "#",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
    },
    {
        title: "Restaurant Booking",
        year: "2024",
        tags: ["Next.js", "Tailwind", "Prisma"],
        url: "#",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
    },
    {
        title: "Freelance Blog",
        year: "2024",
        tags: ["Next.js", "MDX", "Tailwind"],
        url: "#",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80",
    },
    {
        title: "Agency Website",
        year: "2025",
        tags: ["Next.js", "Framer Motion"],
        url: "#",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
    },
];

function ProjectRow({
    project,
    index,
    onHover,
    isAnyHovered,
    isHovered,
}: {
    project: typeof projects[0];
    index: number;
    onHover: (i: number | null) => void;
    isAnyHovered: boolean;
    isHovered: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -60px 0px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => onHover(index)}
            onMouseLeave={() => onHover(null)}
            className="group relative"
        >
            <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-5 border-b border-[var(--foreground)]/10 cursor-pointer"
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
                        {project.tags.map((tag) => (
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
                                <path d="M7 17L17 7" />
                                <path d="M7 7h10v10" />
                            </svg>
                        </motion.span>
                    </motion.div>
                </div>
            </a>
        </motion.div>
    );
}

export default function Work() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });

    const [imgX, setImgX] = useState(0);
    const [imgY, setImgY] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const localX = e.clientX - rect.left;
        const localY = e.clientY - rect.top;

        const offset = 16;
        const containerW = rect.width;
        const containerH = rect.height;

        const goLeft = localX + offset + IMG_W > containerW;
        const goUp = localY + offset + IMG_H > containerH;

        const finalX = goLeft ? localX - offset - IMG_W : localX + offset;
        const finalY = goUp ? localY - offset - IMG_H : localY + offset;

        setImgX(finalX);
        setImgY(finalY);
        mouseX.set(finalX);
        mouseY.set(finalY);
    };

    return (
        <section id="work" className="relative min-h-screen bg-[var(--background)] py-32">
            <div className="w-[78%] mx-auto">
                <div
                    ref={containerRef}
                    className="relative"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    <div className="border-t border-[var(--foreground)]/10">
                        {projects.map((project, i) => (
                            <ProjectRow
                                key={project.title}
                                project={project}
                                index={i}
                                onHover={setHoveredIndex}
                                isAnyHovered={hoveredIndex !== null}
                                isHovered={hoveredIndex === i}
                            />
                        ))}
                    </div>

                    <motion.div
                        className="pointer-events-none absolute z-50 overflow-hidden rounded-lg"
                        style={{
                            width: IMG_W,
                            height: IMG_H,
                            left: 0,
                            top: 0,
                            x: springX,
                            y: springY,
                        }}
                        animate={{
                            opacity: hoveredIndex !== null ? 1 : 0,
                            scale: hoveredIndex !== null ? 1 : 0.85,
                        }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {projects.map((project, i) => (
                            <motion.div
                                key={project.title}
                                className="absolute inset-0"
                                animate={{
                                    opacity: hoveredIndex === i ? 1 : 0,
                                    scale: hoveredIndex === i ? 1 : 1.05,
                                }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover"
                                />
                                <div
                                    className="absolute inset-0"
                                    style={{ background: "linear-gradient(to top, var(--background) 0%, transparent 60%)" }}
                                />
                            </motion.div>
                        ))}

                        <div className="absolute bottom-0 left-0 right-0 p-3">
                            {hoveredIndex !== null && (
                                <motion.div
                                    key={hoveredIndex}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="flex items-center gap-2"
                                >
                                    <span className="text-[11px] font-mono tracking-wide" style={{ color: "var(--main)" }}>
                                        {projects[hoveredIndex].year}
                                    </span>
                                    <span className="text-[var(--foreground)]/40 text-[11px]">/</span>
                                    <span className="text-[var(--foreground)] text-[11px] font-medium">
                                        {projects[hoveredIndex].title}
                                    </span>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>

    );
}