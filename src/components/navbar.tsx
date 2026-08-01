"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, LayoutGroup, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme-provider";

const navItems = [
  {
    label: "Me",
    href: "/#me",
    sectionId: "me",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    label: "Work",
    href: "/#work",
    sectionId: "work",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    label: "Contact",
    href: "/#contact",
    sectionId: "contact",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    label: "Blog",
    href: "/blog",
    sectionId: null,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    label: "Linktree",
    href: "/linktree",
    sectionId: null,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
];

function SunIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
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
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const { theme, toggle } = useTheme();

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
      setActiveSection(null);
    };

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            visibleSections.add(id);
          } else {
            visibleSections.delete(id);
          }
          updateActive();
        },
        { rootMargin: "-20% 0px -20% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  const currentKey = (() => {
    if (pathname === "/blog") return "/blog";
    if (pathname === "/linktree") return "/linktree";
    if (pathname === "/" && activeSection) return `/#${activeSection}`;
    return null;
  })();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: typeof navItems[0]) => {
    if (!item.sectionId) return;
    e.preventDefault();
    if (pathname !== "/") {
      router.push("/");
      setTimeout(() => {
        document.getElementById(item.sectionId!)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      document.getElementById(item.sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        className="fixed left-1/2 -translate-x-1/2 z-50 w-[92%] md:w-[60%] lg:hidden"
        style={{ bottom: "5vh" }}
        initial={{ y: 40, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 28, mass: 0.8, delay: 0.3 }}
      >
        <div className="rounded-full flex items-center p-1 bg-[var(--nav-bg)]">
          <LayoutGroup id="navbar-mobile">
            {navItems.map((item, i) => {
              const isActive = currentKey === item.href;
              return (
                <motion.div
                  key={item.href}
                  className="flex-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.35, ease: "easeOut" }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className="group relative flex items-center justify-center w-full rounded-full py-2.5 cursor-pointer"
                  >
                    <AnimatePresence>
                      {isActive && (
                        <motion.span
                          layoutId="active-pill-mobile"
                          className="absolute inset-0 rounded-full bg-[var(--nav-item-active-bg)]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ type: "spring", stiffness: 400, damping: 34, mass: 0.8 }}
                        />
                      )}
                    </AnimatePresence>
                    <span
                      className="relative z-10 flex items-center justify-center transition-all duration-200 group-hover:scale-110 group-hover:text-[var(--main)]"
                      style={{ color: isActive ? "var(--nav-item-active-text)" : "var(--nav-item-inactive-text)" }}
                    >
                      {item.icon}
                    </span>
                    <AnimatePresence>
                      {isActive && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{ duration: 0.2, delay: 0.08 }}
                          className="relative z-10 font-semibold whitespace-nowrap overflow-hidden text-[11px] tracking-wide"
                          style={{ color: "var(--nav-item-active-text)", marginLeft: "5px" }}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Link>
                </motion.div>
              );
            })}

            <motion.div
              className="flex-shrink-0 flex items-center justify-center px-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + navItems.length * 0.07, duration: 0.35, ease: "easeOut" }}
            >
              <motion.button
                onClick={toggle}
                className="flex items-center justify-center rounded-full w-9 h-9 cursor-pointer transition-colors duration-200 hover:text-[var(--main)]"
                style={{ color: "var(--nav-item-inactive-text)" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle theme"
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
            </motion.div>
          </LayoutGroup>
        </div>
      </motion.nav>

      <motion.div
        className="hidden lg:flex fixed top-0 left-0 right-0 z-50 justify-center pt-5"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 28, mass: 0.8, delay: 0.2 }}
      >
        <div className="flex items-center justify-between w-[78%] h-12">

          <Link href="/" className="flex items-center flex-shrink-0 h-full">
            <svg height="55%" style={{ width: "auto" }} viewBox="0 0 315 146" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 145.455V0L80.0227 0L62 41.8182H37.4886V56.8182H62L80.0227 88.6364H37.4886L38.4886 145.455H0Z" fill="var(--foreground)" />
              <path d="M178.649 0L183.649 145.455H150.695L111.138 73.0341H110.286L135.286 145.455H95.7969L87.7969 0H121.32L162.024 72.1364H163.161L139.161 0H178.649Z" fill="var(--foreground)" />
              <path d="M202.328 145.455L203.328 0H253.817L227.817 56.8182H286.089L261.089 0H310.578V145.455H261.089L286.089 88.6364H227.817L252.817 145.455H202.328Z" fill="var(--foreground)" />
            </svg>
          </Link>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full bg-[var(--nav-bg)] p-1 h-11">
              <LayoutGroup id="navbar-desktop">
                {navItems.map((item, i) => {
                  const isActive = currentKey === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      className="h-full"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.06, duration: 0.3, ease: "easeOut" }}
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item)}
                        className="group relative flex items-center justify-center gap-2 rounded-full h-full px-4 cursor-pointer"
                      >
                        <AnimatePresence>
                          {isActive && (
                            <motion.span
                              layoutId="active-pill-desktop"
                              className="absolute inset-0 rounded-full bg-[var(--nav-item-active-bg)]"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ type: "spring", stiffness: 400, damping: 34, mass: 0.8 }}
                            />
                          )}
                        </AnimatePresence>
                        <span
                          className="relative z-10 flex items-center justify-center transition-all duration-200 group-hover:scale-110 group-hover:text-[var(--main)]"
                          style={{ color: isActive ? "var(--nav-item-active-text)" : "var(--nav-item-inactive-text)" }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                            {item.href === "/#me" && (<><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></>)}
                            {item.href === "/#work" && (<><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></>)}
                            {item.href === "/#contact" && (<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />)}
                            {item.href === "/blog" && (<><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></>)}
                            {item.href === "/linktree" && (<><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></>)}
                          </svg>
                        </span>
                        <span
                          className="relative z-10 font-medium whitespace-nowrap transition-all duration-200 group-hover:text-[var(--main)] text-[13px]"
                          style={{ color: isActive ? "var(--nav-item-active-text)" : "var(--nav-item-inactive-text)" }}
                        >
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </LayoutGroup>
            </div>

            <motion.button
              onClick={toggle}
              className="flex items-center justify-center rounded-full flex-shrink-0 w-11 h-11 cursor-pointer transition-colors duration-200 bg-[var(--nav-bg)] hover:text-[var(--main)]"
              style={{ color: "var(--nav-item-inactive-text)" }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.3, ease: "easeOut" }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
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
          </div>

        </div>
      </motion.div>
    </>
  );
}