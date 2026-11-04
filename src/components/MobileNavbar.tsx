"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    motion,
    AnimatePresence,
    animate,
    useMotionValue,
    useTransform,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/theme-provider";

const mainNavItems = [
    { label: "Me", href: "/#me", sectionId: "me" },
    { label: "Work", href: "/#work", sectionId: "work" },
    { label: "Contact", href: "/#contact", sectionId: "contact" },
    { label: "Blog", href: "/blog", sectionId: null },
    { label: "Linktree", href: "/linktree", sectionId: null },
];

const subNavItems = [
    { label: "Portfolio", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: "Linktree", href: "/linktree" },
];

const cvFiles = [
    { label: "FR", file: "/assets/oussamafannah-fr.pdf", name: "oussamafannah-fr.pdf" },
    { label: "ENG", file: "/assets/oussamafannah-en.pdf", name: "oussamafannah-en.pdf" },
];

const glass =
    "bg-[color-mix(in_srgb,var(--nav-bg)_78%,transparent)] backdrop-blur-md border border-[color:color-mix(in_srgb,var(--nav-item-inactive-text)_12%,transparent)]";

const borderColor = "color-mix(in srgb, var(--nav-item-inactive-text) 12%, transparent)";

const BLOB_W = 52;
const BLOB_H = 100;
const BLOB_EXTRA = 72;
const BLOB_FLARE = 20;
const BLOB_ROUND = 26;

const buildOutline = (h: number) =>
    [
        `M${BLOB_W},0`,
        `A${BLOB_FLARE},${BLOB_FLARE} 0 0 1 ${BLOB_W - BLOB_FLARE},${BLOB_FLARE}`,
        `L${BLOB_ROUND},${BLOB_FLARE}`,
        `A${BLOB_ROUND},${BLOB_ROUND} 0 0 0 0,${BLOB_FLARE + BLOB_ROUND}`,
        `L0,${BLOB_FLARE + h - BLOB_ROUND}`,
        `A${BLOB_ROUND},${BLOB_ROUND} 0 0 0 ${BLOB_ROUND},${BLOB_FLARE + h}`,
        `L${BLOB_W - BLOB_FLARE},${BLOB_FLARE + h}`,
        `A${BLOB_FLARE},${BLOB_FLARE} 0 0 1 ${BLOB_W},${h + BLOB_FLARE * 2}`,
    ].join(" ");

function SunIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
    );
}

function MoonIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
    );
}

function DownloadIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
    );
}

function CheckIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
            <polyline points="20 6 9 17 4 12" />
        </svg>
    );
}

function SideBlob() {
    const { theme, toggle } = useTheme();
    const [open, setOpen] = useState(false);
    const [done, setDone] = useState(false);
    const wrapRef = useRef<HTMLDivElement>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const h = useMotionValue(BLOB_H);
    const outline = useTransform(h, (v) => buildOutline(v));
    const clip = useTransform(outline, (d) => `path('${d} Z')`);
    const totalH = useTransform(h, (v) => v + BLOB_FLARE * 2);

    useEffect(() => {
        const controls = animate(h, open ? BLOB_H + BLOB_EXTRA : BLOB_H, {
            duration: 0.4,
            ease: [0.16, 1, 0.3, 1],
        });
        return () => controls.stop();
    }, [open, h]);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    useEffect(() => {
        if (!open) return;
        const onPointer = (e: PointerEvent) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("pointerdown", onPointer);
        return () => document.removeEventListener("pointerdown", onPointer);
    }, [open]);

    const handleDownload = (file: string, name: string) => {
        const link = document.createElement("a");
        link.href = file;
        link.download = name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setOpen(false);
        setDone(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setDone(false), 1400);
    };

    return (
        <motion.div
            ref={wrapRef}
            className="fixed right-0 top-2 z-50"
            style={{ width: BLOB_W, height: totalH }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
        >
            <motion.div
                aria-hidden
                className="absolute inset-0 bg-[color-mix(in_srgb,var(--nav-bg)_78%,transparent)] backdrop-blur-md"
                style={{ clipPath: clip, WebkitClipPath: clip }}
            />
            <svg
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 overflow-visible"
                width={BLOB_W}
                height={BLOB_H + BLOB_FLARE * 2}
                fill="none"
            >
                <motion.path
                    d={outline}
                    style={{ stroke: borderColor }}
                    strokeWidth="1"
                    strokeLinecap="round"
                />
            </svg>

            <div
                className="absolute left-0 right-0 flex flex-col items-center gap-1"
                style={{ top: BLOB_FLARE, paddingTop: 6 }}
            >
                <motion.button
                    onClick={toggle}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full"
                    style={{ color: "var(--nav-item-inactive-text)" }}
                    whileTap={{ scale: 0.88 }}
                    aria-label="Toggle theme"
                    suppressHydrationWarning
                >
                    <motion.span
                        key={theme}
                        initial={{ rotate: -30, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="flex items-center justify-center"
                        suppressHydrationWarning
                    >
                        {theme === "dark" ? <SunIcon /> : <MoonIcon />}
                    </motion.span>
                </motion.button>

                <span className="h-px w-5 bg-[color:color-mix(in_srgb,var(--nav-item-inactive-text)_15%,transparent)]" />

                <motion.button
                    onClick={() => setOpen((v) => !v)}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full"
                    style={{ color: done || open ? "var(--main)" : "var(--nav-item-inactive-text)" }}
                    whileTap={{ scale: 0.88 }}
                    aria-label="Download CV"
                    aria-expanded={open}
                >
                    <motion.span
                        key={done ? "check" : "arrow"}
                        initial={{ y: done ? 8 : -8, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="flex items-center justify-center"
                    >
                        {done ? <CheckIcon /> : <DownloadIcon />}
                    </motion.span>
                </motion.button>

                <AnimatePresence initial={false}>
                    {open && (
                        <motion.div
                            className="flex flex-col items-center gap-1 overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {cvFiles.map((cv) => (
                                <motion.button
                                    key={cv.label}
                                    onClick={() => handleDownload(cv.file, cv.name)}
                                    className="flex h-8 w-10 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold tracking-wide transition-colors duration-200 active:text-[var(--main)]"
                                    style={{ color: "var(--nav-item-inactive-text)" }}
                                    whileTap={{ scale: 0.88 }}
                                >
                                    {cv.label}
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

const portfolioItem = { label: "Portfolio", href: "/", sectionId: null };
const sectionItems = mainNavItems.filter((item) => item.sectionId);
const tailItems = mainNavItems.filter((item) => !item.sectionId);

const collapse = { duration: 0.55, ease: [0.65, 0, 0.35, 1] as const };

function NavLink({
    item,
    active,
    onClick,
    linkRef,
}: {
    item: (typeof mainNavItems)[0];
    active: boolean;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    linkRef?: (el: HTMLAnchorElement | null) => void;
}) {
    return (
        <Link
            ref={linkRef}
            href={item.href}
            onClick={onClick}
            className="group relative flex h-full items-center justify-center rounded-full px-3.5"
        >
            <span
                className="relative z-10 whitespace-nowrap text-[12px] font-medium transition-colors duration-200"
                style={{ color: active ? "var(--nav-item-active-text)" : "var(--nav-item-inactive-text)" }}
            >
                {item.label}
            </span>
        </Link>
    );
}

export default function MobileNavbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [activeSection, setActiveSection] = useState<string | null>("me");
    const [pending, setPending] = useState<string | null>(null);

    const rowRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
    const setRef = (href: string) => (el: HTMLAnchorElement | null) => {
        itemRefs.current[href] = el;
    };
    const pillX = useMotionValue(0);
    const pillW = useMotionValue(0);
    const pillState = useRef({ x: 0, w: 0, dx: 0, dw: 0, key: null as string | null, placed: false });
    const targetRef = useRef<string | null>(null);
    const keepUntil = useRef(0);
    const loopRunning = useRef(false);

    const kick = useCallback(
        (ms: number) => {
            keepUntil.current = Math.max(keepUntil.current, performance.now() + ms);
            if (loopRunning.current) return;
            loopRunning.current = true;
            let last = performance.now();
            const tick = (now: number) => {
                const dt = Math.min((now - last) / 1000, 0.05);
                last = now;
                const key = targetRef.current;
                const el = key ? itemRefs.current[key] : null;
                if (el) {
                    const st = pillState.current;
                    const tx = el.offsetLeft;
                    const tw = el.offsetWidth;
                    if (st.key !== key) {
                        if (st.placed) {
                            st.dx = st.x - tx;
                            st.dw = st.w - tw;
                        } else {
                            st.dx = 0;
                            st.dw = 0;
                        }
                        st.key = key;
                    }
                    const f = 1 - Math.exp(-dt * 11);
                    st.dx -= st.dx * f;
                    st.dw -= st.dw * f;
                    if (Math.abs(st.dx) < 0.2) st.dx = 0;
                    if (Math.abs(st.dw) < 0.2) st.dw = 0;
                    st.x = tx + st.dx;
                    st.w = tw + st.dw;
                    st.placed = true;
                    pillX.set(st.x);
                    pillW.set(st.w);
                }
                if (now < keepUntil.current) {
                    requestAnimationFrame(tick);
                } else {
                    loopRunning.current = false;
                }
            };
            requestAnimationFrame(tick);
        },
        [pillX, pillW]
    );

    useEffect(() => {
        const el = rowRef.current;
        if (!el) return;
        const observer = new ResizeObserver(() => kick(400));
        observer.observe(el);
        return () => observer.disconnect();
    }, [kick]);

    const isSubPage = pathname === "/blog" || pathname === "/linktree" || pathname.startsWith("/blog/");

    useEffect(() => {
        if (pathname !== "/") return;

        const sectionIds = ["me", "work", "contact"];
        const visibleSections = new Set<string>();

        const updateActive = () => {
            for (const id of ["contact", "work", "me"]) {
                if (visibleSections.has(id)) {
                    setActiveSection(id);
                    return;
                }
            }
            setActiveSection("me");
        };

        const observers: IntersectionObserver[] = [];

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) visibleSections.add(id);
                    else visibleSections.delete(id);
                    updateActive();
                },
                { rootMargin: "-20% 0px -20% 0px", threshold: 0 }
            );
            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, [pathname]);

    const goingSub = isSubPage || pending !== null;
    const [mode, setMode] = useState<"sections" | "portfolio">(isSubPage ? "portfolio" : "sections");

    const routeKey = (() => {
        if (pathname === "/blog" || pathname.startsWith("/blog/")) return "/blog";
        if (pathname === "/linktree") return "/linktree";
        if (pathname === "/" && activeSection) return `/#${activeSection}`;
        return null;
    })();

    const target = pending ?? routeKey;

    useEffect(() => {
        setPending(null);
    }, [pathname]);

    useEffect(() => {
        setMode(goingSub ? "portfolio" : "sections");
    }, [goingSub]);

    useEffect(() => {
        if (target && !targetRef.current) pillState.current.placed = false;
        targetRef.current = target;
        kick(1800);
    }, [target, mode, kick]);

    const scrollToSection = (sectionId: string) => {
        const el = document.getElementById(sectionId);
        if (!el) return;
        window.scrollTo({ top: el.offsetTop, behavior: "smooth" });
    };

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: (typeof mainNavItems)[0]) => {
        if (!item.sectionId) return;
        e.preventDefault();
        if (pathname !== "/") {
            router.push("/");
            setTimeout(() => scrollToSection(item.sectionId!), 350);
        } else {
            scrollToSection(item.sectionId);
        }
    };

    return (
        <div className="lg:hidden">
            <SideBlob />

            <motion.div
                className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-6 pt-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
            >
                <div className="pointer-events-auto">
                    <div className={`relative flex h-11 items-center overflow-hidden rounded-full p-1 ${glass}`}>
                        <div ref={rowRef} className="relative flex h-full w-max items-center">
                            <motion.span
                                aria-hidden
                                className="pointer-events-none absolute bottom-0 left-0 top-0 rounded-full bg-[var(--nav-item-active-bg)]"
                                style={{ x: pillX, width: pillW }}
                                initial={false}
                                animate={{ opacity: target ? 1 : 0 }}
                                transition={{ duration: 0.2 }}
                            />

                            <motion.div
                                className="flex h-full overflow-hidden"
                                initial={false}
                                animate={{
                                    width: mode === "sections" ? "auto" : 0,
                                    opacity: mode === "sections" ? 1 : 0,
                                }}
                                transition={collapse}
                                aria-hidden={mode !== "sections"}
                                inert={mode !== "sections" ? true : undefined}
                            >
                                {sectionItems.map((item) => (
                                    <NavLink
                                        key={item.href}
                                        item={item}
                                        active={target === item.href}
                                        onClick={(e) => handleNavClick(e, item)}
                                        linkRef={setRef(item.href)}
                                    />
                                ))}
                            </motion.div>

                            <motion.div
                                className="flex h-full overflow-hidden"
                                initial={false}
                                animate={{
                                    width: mode === "portfolio" ? "auto" : 0,
                                    opacity: mode === "portfolio" ? 1 : 0,
                                }}
                                transition={collapse}
                                aria-hidden={mode !== "portfolio"}
                                inert={mode !== "portfolio" ? true : undefined}
                            >
                                <NavLink
                                    item={portfolioItem}
                                    active={target === portfolioItem.href}
                                    linkRef={setRef(portfolioItem.href)}
                                />
                            </motion.div>

                            {tailItems.map((item) => (
                                <NavLink
                                    key={item.href}
                                    item={item}
                                    active={target === item.href}
                                    onClick={() => setPending(item.href)}
                                    linkRef={setRef(item.href)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}