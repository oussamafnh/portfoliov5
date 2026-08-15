"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const LINKS = [
  {
    label: "GitHub",
    sub: "Check my code",
    href: "https://github.com/oussamafnh",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    sub: "Let's connect",
    href: "https://www.linkedin.com/in/oussama-fannah/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    sub: "My thoughts",
    href: "https://x.com/OTFnnh",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Email",
    sub: "Drop a message",
    href: "mailto:fannahoussama4@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    sub: "Let's chat",
    href: "https://wa.me/+212687953709",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
  },
];

function LinkRow({
  link,
  index,
  hoveredIndex,
  setHoveredIndex,
}: {
  link: (typeof LINKS)[0];
  index: number;
  hoveredIndex: number | null;
  setHoveredIndex: (i: number | null) => void;
}) {
  const isHovered = hoveredIndex === index;
  const isAnyHovered = hoveredIndex !== null;

  return (
    <motion.a
      href={link.href}
      target={link.href.startsWith("http") ? "_blank" : undefined}
      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group flex items-center justify-between py-5 border-b border-[var(--foreground)]/8 cursor-pointer"
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="flex items-center gap-5"
        animate={{ x: isHovered ? 8 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      >
        <motion.span
          className="font-mono text-[10px] tracking-[0.15em] tabular-nums"
          animate={{
            color: isHovered ? "var(--main)" : "var(--foreground)",
            opacity: isAnyHovered && !isHovered ? 0.2 : isHovered ? 1 : 0.3,
          }}
          transition={{ duration: 0.2 }}
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>

        <div className="flex flex-col gap-0.5">
          <motion.span
            className="font-bold tracking-tight"
            style={{ fontSize: "clamp(16px, 3vw, 22px)" }}
            animate={{
              color: isHovered ? "var(--main)" : "var(--foreground)",
              opacity: isAnyHovered && !isHovered ? 0.2 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            {link.label}
          </motion.span>
          <motion.span
            className="font-mono text-[11px] tracking-wide"
            animate={{
              color: isHovered ? "var(--main)" : "var(--foreground)",
              opacity: isAnyHovered && !isHovered ? 0.1 : isHovered ? 0.7 : 0.35,
            }}
            transition={{ duration: 0.2 }}
          >
            {link.sub}
          </motion.span>
        </div>
      </motion.div>

      <div className="flex items-center gap-4">
        <motion.span
          animate={{
            color: isHovered ? "var(--main)" : "var(--foreground)",
            opacity: isAnyHovered && !isHovered ? 0.1 : isHovered ? 1 : 0.3,
            x: isHovered ? 2 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          {link.icon}
        </motion.span>

        <motion.span
          animate={{
            color: isHovered ? "var(--main)" : "var(--foreground)",
            opacity: isAnyHovered && !isHovered ? 0.1 : isHovered ? 1 : 0.2,
            x: isHovered ? 3 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17L17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </motion.span>
      </div>
    </motion.a>
  );
}

export default function LinktreeClient() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[var(--background)] flex flex-col">
      <div className="w-[90%] lg:w-[78%] mx-auto flex flex-col justify-center flex-1 py-32 max-w-2xl">
        <div className="flex flex-col gap-16">

          <div className="flex flex-col gap-6">
            <motion.span
              className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--main)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Links
            </motion.span>

            <div>
              <div className="overflow-hidden">
                <motion.h1
                  className="font-black uppercase leading-[0.82] tracking-tighter text-[var(--foreground)]"
                  style={{ fontSize: "clamp(42px, 8vw, 70px)" }}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  Oussama Fannah
                </motion.h1>
              </div>
            </div>
          </div>

          <div className="flex flex-col border-t border-[var(--foreground)]/8">
            {LINKS.map((link, i) => (
              <LinkRow
                key={link.href}
                link={link}
                index={i}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
              />
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}