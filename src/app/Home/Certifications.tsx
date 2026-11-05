"use client";

import { useReducedMotion } from "framer-motion";
import { useState } from "react";

type Cert = {
  title: string;
  issuer: string;
  date: string;
  href: string;
};

const CERTS: Cert[] = [
  {
    title: "Developing with GitHub Copilot and VS Code",
    issuer: "Microsoft",
    date: "Oct 2025",
    href: "https://www.coursera.org/account/accomplishments/verify/N7BAT8QW00WJ",
  },
  {
    title: "Developing Back-End Apps with Node.js and Express",
    issuer: "IBM",
    date: "Jul 2025",
    href: "https://www.coursera.org/account/accomplishments/records/UOW3YDZNAG7H",
  },
  {
    title: "Introduction to Back-End Development",
    issuer: "Meta",
    date: "Feb 2025",
    href: "https://www.coursera.org/account/accomplishments/verify/BIGSOXZI3SQU",
  },
  {
    title: "Docker for Beginners with Hands-on labs",
    issuer: "KodeKloud",
    date: "Feb 2025",
    href: "https://www.coursera.org/account/accomplishments/verify/DMHZNIP2TTQA",
  },
];

function Item({ cert, index }: { cert: Cert; index: number }) {
  return (
    <a
      href={cert.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-[460px] flex-shrink-0 flex-col gap-5 border-l border-[#131313]/20 px-10 py-2 text-[#131313]"
    >
      <span className="text-[12px] font-light tabular-nums tracking-[0.12em] opacity-60">
        {String((index % CERTS.length) + 1).padStart(2, "0")} — {cert.date}
      </span>

      <span className="w-fit text-[64px] font-light leading-none tracking-[-0.03em] underline decoration-transparent decoration-[3px] underline-offset-[10px] transition-[text-decoration-color] duration-300 group-hover:decoration-[var(--blush)]">
        {cert.issuer}
      </span>

      <span className="max-w-[320px] text-[15px] font-light leading-snug opacity-70">
        {cert.title}
      </span>
    </a>
  );
}

export default function Certifications() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const half = [...CERTS, ...CERTS];
  const loop = [...half, ...half];

  return (
    <section
      id="certifications"
      className="relative hidden w-full overflow-hidden bg-[var(--main)] py-20 lg:block"
      aria-label="Certifications"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex w-max"
        style={{
          animation: reduce ? "none" : "cert-loop 60s linear infinite",
          animationPlayState: paused ? "paused" : "running",
          willChange: "transform",
        }}
      >
        {loop.map((c, i) => (
          <Item key={i} cert={c} index={i} />
        ))}
      </div>
      <style>{`@keyframes cert-loop{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}