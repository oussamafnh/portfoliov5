"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type CSSProperties } from "react";

const BADGE_W = 1448;
const BADGE_H = 1086;
const CARD_INSET = { left: 521, right: 521, top: 366, bottom: 146 };

const THEMES: Record<"light" | "dark", { src: string; bg: string | null; ink: string | null }> = {
  light: { src: "/assets/linktreeone.png", bg: null, ink: null },
  dark: { src: "/assets/linktreetwo.png", bg: null, ink: null },
};

const pct = (v: number, total: number) => `${((v / total) * 100).toFixed(3)}%`;

const CARD_STYLE: CSSProperties = {
  left: pct(CARD_INSET.left, BADGE_W),
  right: pct(CARD_INSET.right, BADGE_W),
  top: pct(CARD_INSET.top, BADGE_H),
  bottom: pct(CARD_INSET.bottom, BADGE_H),
  containerType: "inline-size",
};

const soft = (p: number) => `color-mix(in srgb, var(--ink) ${p}%, transparent)`;

type Sample = { r: number; g: number; b: number; a: number };

function samplePixel(src: string, x: number, y: number): Promise<Sample | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      try {
        const sx = Math.min(img.naturalWidth - 1, Math.round((x / BADGE_W) * img.naturalWidth));
        const sy = Math.min(img.naturalHeight - 1, Math.round((y / BADGE_H) * img.naturalHeight));
        const c = document.createElement("canvas");
        c.width = 1;
        c.height = 1;
        const ctx = c.getContext("2d");
        if (!ctx) return resolve(null);
        ctx.drawImage(img, sx, sy, 1, 1, 0, 0, 1, 1);
        const d = ctx.getImageData(0, 0, 1, 1).data;
        resolve({ r: d[0], g: d[1], b: d[2], a: d[3] });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

const luminance = (s: Sample) => (0.2126 * s.r + 0.7152 * s.g + 0.0722 * s.b) / 255;
const toCss = (s: Sample) => `rgb(${s.r}, ${s.g}, ${s.b})`;

type Look = { bg: string | null; ink: string | null };

async function readLook(src: string): Promise<Look> {
  const bg = await samplePixel(src, 4, 4);
  const card = await samplePixel(src, CARD_INSET.left + 14, CARD_INSET.top + 14);
  return {
    bg: bg && bg.a > 250 ? toCss(bg) : null,
    ink: card && card.a > 250 ? (luminance(card) > 0.5 ? "#111111" : "#f4f4f4") : null,
  };
}

function detectDark(): boolean {
  const root = document.documentElement;
  const cl = root.classList;
  const theme = root.dataset.theme;
  const scheme = root.style.colorScheme;
  const hasMarker = cl.contains("dark") || cl.contains("light") || !!theme || !!scheme;
  const fallback = () => {
    if (hasMarker) return cl.contains("dark") || theme === "dark" || scheme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  };

  try {
    const el = document.createElement("div");
    el.style.cssText =
      "position:fixed;width:0;height:0;pointer-events:none;background-color:var(--background)";
    document.body.appendChild(el);
    const color = getComputedStyle(el).backgroundColor;
    el.remove();

    const c = document.createElement("canvas");
    c.width = 1;
    c.height = 1;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return fallback();
    ctx.fillStyle = "#010203";
    ctx.fillStyle = color;
    if (ctx.fillStyle === "#010203") return fallback();
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    if (d[3] < 250) return fallback();
    return (0.2126 * d[0] + 0.7152 * d[1] + 0.0722 * d[2]) / 255 < 0.5;
  } catch {
    return fallback();
  }
}

function useIsDark() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const timers: number[] = [];

    const update = () => setDark(detectDark());
    const schedule = () => {
      update();
      timers.push(window.setTimeout(update, 60));
      timers.push(window.setTimeout(update, 500));
    };

    update();

    const mo = new MutationObserver(schedule);
    const opts = { attributes: true, attributeFilter: ["class", "data-theme", "style"] };
    mo.observe(document.documentElement, opts);
    mo.observe(document.body, opts);
    mq.addEventListener("change", schedule);
    window.addEventListener("storage", schedule);

    return () => {
      mo.disconnect();
      mq.removeEventListener("change", schedule);
      window.removeEventListener("storage", schedule);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return dark;
}

const LINKS = [
  {
    label: "GitHub",
    sub: "Check my code",
    href: "https://github.com/oussamafnh",
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    sub: "Let's connect",
    href: "https://www.linkedin.com/in/oussama-fannah/",
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    sub: "My thoughts",
    href: "https://x.com/OTFnnh",
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Email",
    sub: "Drop a message",
    href: "mailto:fannahoussama4@gmail.com",
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
  },
];

function Logo({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      role="img"
      aria-label="Oussama Fannah"
      viewBox="0 0 926 95"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <path d="M497.966 95C496.446 95 495.138 94.545 494.043 93.636C492.948 92.788 492.462 91.03 492.583 88.364C492.705 85.394 492.918 82.303 493.222 79.091C493.526 75.879 493.861 72.879 494.226 70.091C495.016 63.97 495.199 59.242 494.773 55.909C494.408 52.515 493.465 50.091 491.945 48.636C490.485 47.182 488.508 46.212 486.014 45.727C484.798 45.485 483.825 45.03 483.095 44.364C482.365 43.636 482 42.697 482 41.545C482 40.03 482.608 39.03 483.825 38.545C484.98 38.061 486.471 37.818 488.295 37.818C489.694 37.818 491.489 37.909 493.678 38.091C495.929 38.212 498.331 38.303 500.886 38.364C503.015 31.394 505.417 25.636 508.093 21.0909C510.77 16.5455 513.689 12.9697 516.852 10.3637C520.015 7.69699 523.36 5.8485 526.888 4.8182C530.416 3.7273 534.065 3.1819 537.836 3.1819C542.52 3.1819 544.861 4.8485 544.861 8.1819C544.861 9.8182 544.071 11.0606 542.489 11.9091C540.908 12.7576 538.505 13.4546 535.282 14C531.45 14.6667 528.074 15.9091 525.155 17.7273C522.296 19.5455 519.772 22.1212 517.582 25.455C515.453 28.788 513.568 33.091 511.925 38.364C520.38 38.182 527.314 37.727 532.727 37C538.14 36.273 542.307 35.576 545.226 34.909C548.207 34.182 550.275 33.818 551.43 33.818C553.073 33.818 554.076 34.212 554.441 35C554.867 35.788 555.08 36.636 555.08 37.545C555.08 38.576 554.107 39.636 552.16 40.727C550.883 41.455 548.845 42.273 546.048 43.182C543.25 44.03 539.965 44.879 536.194 45.727C532.423 46.515 528.439 47.182 524.242 47.727C520.106 48.212 516.061 48.455 512.108 48.455C511.135 48.455 510.253 48.455 509.462 48.455C508.793 51.97 508.124 55.697 507.455 59.636C506.847 63.515 506.299 67.303 505.813 71C505.326 74.697 504.9 78.061 504.535 81.091C504.231 84.121 504.049 86.545 503.988 88.364C503.927 90.606 503.349 92.273 502.254 93.364C501.159 94.455 499.73 95 497.966 95Z" fill="#469446" />
      <path d="M543.979 85.182C540.147 85.182 537.349 84.03 535.585 81.727C533.882 79.364 533.031 76.364 533.031 72.727C533.031 69.273 533.791 65.939 535.312 62.727C536.832 59.455 538.87 56.333 541.424 53.364C543.979 50.394 546.838 47.636 550.001 45.091C553.163 42.485 556.357 40.152 559.58 38.091C562.865 35.97 565.997 34.182 568.978 32.727C571.958 31.212 574.543 30.061 576.733 29.273C578.922 28.485 580.504 28.091 581.477 28.091C582.511 28.091 583.363 28.364 584.032 28.909C584.762 29.394 585.127 30.364 585.127 31.818C585.127 33.333 584.518 34.697 583.302 35.909C582.085 37.121 580.595 38.152 578.831 39C576.337 40.212 573.509 41.697 570.346 43.455C567.244 45.152 564.112 47.091 560.949 49.273C557.786 51.455 554.867 53.788 552.19 56.273C549.575 58.758 547.446 61.364 545.804 64.091C544.162 66.758 543.34 69.485 543.34 72.273C543.34 72.879 543.462 73.364 543.705 73.727C543.949 74.091 544.466 74.273 545.256 74.273C546.29 74.273 547.659 73.788 549.362 72.818C551.065 71.788 552.92 70.455 554.927 68.818C556.935 67.121 558.942 65.273 560.949 63.273C562.956 61.212 564.811 59.152 566.514 57.091C568.278 54.97 569.738 53 570.894 51.182C571.745 49.788 572.749 48.636 573.904 47.727C575.121 46.818 576.368 46.364 577.645 46.364C578.679 46.364 579.531 46.667 580.2 47.273C580.93 47.818 581.295 48.818 581.295 50.273C581.295 50.758 581.264 51.909 581.203 53.727C581.143 55.485 581.051 57.636 580.93 60.182C580.869 62.667 580.838 65.273 580.838 68C580.838 70.364 581.051 72.424 581.477 74.182C581.964 75.879 582.967 76.727 584.488 76.727C586.313 76.727 588.198 76.091 590.145 74.818C592.091 73.485 593.977 71.818 595.801 69.818C597.687 67.758 599.42 65.576 601.002 63.273C602.583 60.97 603.921 58.788 605.016 56.727C606.172 54.606 606.993 52.909 607.479 51.636C608.27 46.303 609.304 42.121 610.581 39.091C611.859 36 613.258 33.818 614.778 32.545C616.36 31.273 617.88 30.636 619.34 30.636C620.982 30.636 622.351 31.03 623.446 31.818C624.601 32.606 625.179 34.455 625.179 37.364C625.179 38.879 624.541 41.152 623.263 44.182C621.986 47.212 620.283 50.545 618.154 54.182C617.667 56.909 617.363 59.727 617.242 62.636C617.12 65.545 617.303 68.273 617.789 70.818C619.431 69.667 621.104 67.97 622.807 65.727C624.51 63.424 626.213 60.879 627.916 58.091C629.619 55.242 631.322 52.394 633.025 49.545C634.729 46.636 636.401 43.97 638.043 41.545C639.747 39.121 641.389 37.182 642.97 35.727C644.612 34.212 646.224 33.455 647.806 33.455C649.448 33.455 650.938 33.758 652.276 34.364C653.675 34.909 654.831 36 655.743 37.636C656.716 39.212 657.446 41.485 657.933 44.455C658.48 47.364 658.754 51.182 658.754 55.909C658.754 58.394 658.997 60.818 659.484 63.182C659.97 65.485 660.792 67.394 661.947 68.909C663.103 70.364 664.715 71.091 666.783 71.091C670.128 71.091 673.108 70.545 675.724 69.455C678.339 68.303 680.62 66.97 682.567 65.455C684.513 63.939 686.125 62.636 687.402 61.545C688.74 60.394 689.774 59.818 690.504 59.818C691.721 59.818 692.633 60.182 693.241 60.909C693.91 61.576 694.245 62.424 694.245 63.455C694.245 64.061 693.728 65.121 692.694 66.636C691.721 68.091 690.352 69.727 688.588 71.545C686.885 73.303 684.878 75.03 682.567 76.727C680.316 78.364 677.914 79.727 675.359 80.818C672.804 81.909 670.219 82.455 667.604 82.455C662.86 82.455 658.936 81.606 655.834 79.909C652.793 78.152 650.512 75.242 648.992 71.182C647.532 67.061 646.802 61.515 646.802 54.545C646.802 54.121 646.802 53.727 646.802 53.364C646.802 53 646.802 52.636 646.802 52.273C646.802 50.758 646.772 49.455 646.711 48.364C646.711 47.273 646.559 46.424 646.255 45.818C645.281 47.455 644.095 49.515 642.696 52C641.358 54.485 639.868 57.152 638.226 60C636.584 62.849 634.82 65.667 632.934 68.455C631.11 71.242 629.254 73.788 627.369 76.091C625.483 78.394 623.598 80.242 621.712 81.636C619.888 83.03 618.154 83.727 616.512 83.727C615.295 83.727 613.957 83.121 612.497 81.909C611.098 80.697 609.912 79.061 608.939 77C607.966 74.879 607.479 72.485 607.479 69.818C604.864 73.091 602.157 76.091 599.359 78.818C596.562 81.485 593.794 83.606 591.057 85.182C588.381 86.818 585.826 87.636 583.393 87.636C581.386 87.636 579.439 87.061 577.554 85.909C575.729 84.758 574.148 82.697 572.81 79.727C571.471 76.758 570.62 72.545 570.255 67.091C567.396 70.667 564.416 73.818 561.314 76.545C558.273 79.273 555.262 81.394 552.281 82.909C549.362 84.424 546.594 85.182 543.979 85.182Z" fill="#469446" />
      <path d="M693.754 84.818C692.295 84.818 690.835 84.333 689.375 83.364C687.976 82.333 686.82 80.879 685.908 79C684.996 77.061 684.54 74.727 684.54 72C684.54 68.364 685.026 64.485 685.999 60.364C687.033 56.242 688.28 52.121 689.74 48C691.2 43.879 692.629 40 694.028 36.364C694.697 34.606 695.518 33.424 696.491 32.818C697.465 32.152 698.742 31.818 700.323 31.818C703.912 31.818 705.706 33.606 705.706 37.182C705.706 37.788 705.433 38.97 704.885 40.727C704.338 42.424 703.608 44.515 702.695 47C701.844 49.485 700.932 52.182 699.958 55.091C699.046 57.939 698.194 60.849 697.404 63.818C696.674 66.727 696.096 69.485 695.67 72.091C697.069 69.97 698.62 67.333 700.323 64.182C702.087 60.97 703.942 57.606 705.889 54.091C707.896 50.576 709.903 47.303 711.91 44.273C713.917 41.182 715.894 38.667 717.841 36.727C719.787 34.788 721.642 33.818 723.406 33.818C724.927 33.818 726.356 34.121 727.694 34.727C729.093 35.273 730.31 36.364 731.344 38C732.378 39.576 733.168 41.849 733.716 44.818C734.324 47.788 734.628 51.697 734.628 56.545C734.628 58.97 734.841 61.333 735.267 63.636C735.753 65.879 736.544 67.758 737.639 69.273C738.734 70.727 740.285 71.455 742.292 71.455C745.759 71.455 748.861 70.818 751.598 69.545C754.335 68.273 756.737 66.788 758.806 65.091C760.874 63.394 762.607 61.909 764.006 60.636C764.857 59.788 765.587 59.121 766.196 58.636C766.865 58.152 767.412 57.909 767.838 57.909C769.115 57.909 770.027 58.242 770.575 58.909C771.183 59.576 771.487 60.485 771.487 61.636C771.487 62.242 770.97 63.364 769.936 65C768.902 66.636 767.443 68.515 765.557 70.636C763.732 72.697 761.634 74.697 759.262 76.636C756.89 78.576 754.335 80.182 751.598 81.455C748.861 82.727 746.063 83.364 743.204 83.364C738.399 83.364 734.415 82.515 731.252 80.818C728.15 79.061 725.839 76.152 724.318 72.091C722.798 67.97 722.037 62.364 722.037 55.273C722.037 55.091 722.037 54.788 722.037 54.364C722.037 52.485 722.007 50.818 721.946 49.364C721.946 47.909 721.855 46.727 721.673 45.818C720.638 47.697 719.392 49.939 717.932 52.545C716.533 55.152 715.012 57.939 713.37 60.909C711.728 63.818 710.025 66.697 708.261 69.545C706.497 72.333 704.733 74.879 702.969 77.182C701.266 79.485 699.624 81.333 698.042 82.727C696.461 84.121 695.032 84.818 693.754 84.818Z" fill="#469446" />
      <path d="M769.392 88.273C767.445 88.273 765.681 87.727 764.1 86.636C762.519 85.606 761.272 84.242 760.359 82.545C759.447 80.788 758.991 78.909 758.991 76.909C758.991 73.152 759.812 69.485 761.454 65.909C763.157 62.333 765.377 58.939 768.114 55.727C770.852 52.515 773.832 49.576 777.056 46.909C780.34 44.182 783.594 41.849 786.818 39.909C790.102 37.97 793.083 36.455 795.759 35.364C798.496 34.273 800.625 33.727 802.145 33.727C803.909 33.727 805.339 34.121 806.433 34.909C807.589 35.636 808.167 36.788 808.167 38.364C808.167 38.849 808.045 39.242 807.802 39.545C808.593 39.727 809.231 40.182 809.718 40.909C810.205 41.636 810.448 42.727 810.448 44.182C810.448 44.788 810.296 46.364 809.992 48.909C809.688 51.455 809.353 54.545 808.988 58.182C808.684 61.818 808.532 65.606 808.532 69.545C808.532 70.152 808.623 70.697 808.806 71.182C808.988 71.606 809.383 71.818 809.992 71.818C812.425 71.818 814.888 71.333 817.382 70.364C819.936 69.333 822.4 68.091 824.772 66.636C827.205 65.121 829.394 63.636 831.341 62.182C833.348 60.667 835.021 59.424 836.359 58.455C837.758 57.424 838.67 56.909 839.096 56.909C841.164 56.909 842.198 57.939 842.198 60C842.198 60.545 841.529 61.697 840.191 63.455C838.913 65.152 837.15 67.121 834.899 69.364C832.649 71.545 830.124 73.727 827.326 75.909C824.589 78.03 821.731 79.788 818.75 81.182C815.831 82.576 813.002 83.273 810.265 83.273C806.92 83.273 804.365 82.485 802.602 80.909C800.898 79.333 799.682 77.212 798.952 74.545C798.283 71.818 797.918 68.758 797.857 65.364C794.755 69.788 791.532 73.727 788.186 77.182C784.902 80.576 781.648 83.273 778.424 85.273C775.2 87.273 772.19 88.273 769.392 88.273ZM801.689 42.727C795.728 45.576 790.376 48.849 785.632 52.545C780.887 56.182 777.116 60 774.318 64C771.581 68 770.213 71.849 770.213 75.545C770.213 76.576 770.699 77.091 771.673 77.091C772.828 77.091 774.349 76.424 776.234 75.091C778.181 73.758 780.279 72 782.53 69.818C784.78 67.576 787.031 65.091 789.281 62.364C791.532 59.576 793.63 56.727 795.576 53.818C797.523 50.909 799.074 48.121 800.229 45.455C800.655 44.485 801.142 43.576 801.689 42.727Z" fill="#469446" />
      <path d="M840.603 91.909C837.806 91.909 835.798 91.121 834.582 89.545C833.365 87.97 832.757 85.667 832.757 82.636C832.757 79.849 833.274 76.212 834.308 71.727C835.403 67.182 836.832 62.121 838.596 56.545C840.421 50.909 842.459 45.121 844.709 39.182C846.96 33.182 849.301 27.303 851.734 21.5455C854.167 15.7273 856.539 10.394 858.851 5.54549C859.945 3.42429 861.101 1.9697 862.318 1.1819C863.534 0.394 864.872 0 866.332 0C867.731 0 868.917 0.394 869.89 1.1819C870.863 1.9091 871.35 3.09089 871.35 4.72729C871.35 5.09089 870.863 6.4849 869.89 8.9091C868.917 11.2728 867.64 14.3637 866.058 18.1819C864.477 21.9394 862.743 26.182 860.858 30.909C858.972 35.576 857.087 40.455 855.201 45.545C853.316 50.576 851.613 55.545 850.092 60.455C848.571 65.364 847.355 69.909 846.443 74.091C848.571 71.242 850.852 68.091 853.285 64.636C855.779 61.121 858.303 57.636 860.858 54.182C863.473 50.667 866.028 47.455 868.522 44.545C871.076 41.636 873.448 39.303 875.638 37.545C877.828 35.788 879.744 34.909 881.386 34.909C884.427 34.909 886.86 35.758 888.685 37.455C890.57 39.091 891.513 41.939 891.513 46C891.513 47.879 891.148 50.152 890.418 52.818C889.688 55.424 888.806 58.182 887.772 61.091C886.799 63.939 885.948 66.697 885.218 69.364C884.488 72.03 884.123 74.364 884.123 76.364C884.123 77.455 884.64 78 885.674 78C888.654 78 891.665 77.364 894.706 76.091C897.808 74.818 900.758 73.242 903.556 71.364C906.415 69.424 909 67.515 911.311 65.636C913.683 63.697 915.599 62.091 917.059 60.818C918.093 59.849 919.036 59.212 919.887 58.909C920.739 58.545 921.53 58.364 922.26 58.364C924.753 58.364 926 59.606 926 62.091C926 62.576 925.909 63.182 925.726 63.909C925.544 64.576 924.966 65.424 923.993 66.455C923.02 67.485 921.56 68.939 919.614 70.818C917.667 72.697 915.386 74.697 912.771 76.818C910.216 78.939 907.419 80.97 904.377 82.909C901.397 84.788 898.325 86.333 895.162 87.545C892 88.758 888.928 89.364 885.948 89.364C881.447 89.364 877.98 88.091 875.547 85.545C873.114 83.061 871.897 79.667 871.897 75.364C871.897 72.394 872.506 68.667 873.722 64.182C874.939 59.636 876.307 55 877.828 50.273C875.699 52.333 873.479 54.788 871.167 57.636C868.856 60.424 866.514 63.394 864.142 66.545C861.77 69.636 859.428 72.697 857.117 75.727C854.867 78.697 852.707 81.424 850.639 83.909C848.571 86.333 846.686 88.273 844.983 89.727C843.28 91.182 841.82 91.909 840.603 91.909Z" fill="#469446" />
      <path d="M29.0979 86C19.1499 86 11.7955 82.6228 7.03467 75.8684C2.34489 69.114 0 59.6579 0 47.5C0 35.3421 2.34489 25.886 7.03467 19.1316C11.7955 12.3772 19.1499 9 29.0979 9C39.0459 9 46.3648 12.3772 51.0546 19.1316C55.8155 25.886 58.1959 35.3421 58.1959 47.5C58.1959 59.6579 55.8155 69.114 51.0546 75.8684C46.3648 82.6228 39.0459 86 29.0979 86ZM29.0979 73.0956C33.6456 73.0956 36.7721 71.4247 38.4775 68.0831C40.2539 64.6704 41.1421 59.9423 41.1421 53.8989V40.9945C41.1421 35.0222 40.2539 30.3652 38.4775 27.0235C36.7721 23.6108 33.6456 21.9044 29.0979 21.9044C24.5503 21.9044 21.3882 23.6108 19.6118 27.0235C17.9064 30.3652 17.0537 35.0222 17.0537 40.9945V54.0055C17.0537 59.9778 17.9064 64.6704 19.6118 68.0831C21.3882 71.4247 24.5503 73.0956 29.0979 73.0956Z" fill="#131313" />
      <path d="M82.8821 10.2798V57.4183C82.8821 59.7645 82.9532 61.9331 83.0953 63.9238C83.3085 65.8435 83.7348 67.4788 84.3744 68.8296C85.0849 70.1805 86.1153 71.247 87.4653 72.0291C88.8154 72.7401 90.6629 73.0956 93.0078 73.0956C95.3527 73.0956 97.2002 72.7401 98.5503 72.0291C99.9004 71.247 100.895 70.1805 101.535 68.8296C102.245 67.4788 102.672 65.8435 102.814 63.9238C103.027 61.9331 103.133 59.7645 103.133 57.4183V10.2798H119.121V55.2853C119.121 60.4044 118.766 64.8837 118.055 68.723C117.416 72.5623 116.137 75.7618 114.218 78.3213C112.3 80.8809 109.635 82.8006 106.224 84.0803C102.814 85.3601 98.4082 86 93.0078 86C87.6075 86 83.2019 85.3601 79.7912 84.0803C76.3804 82.8006 73.7158 80.8809 71.7972 78.3213C69.8787 75.7618 68.5641 72.5623 67.8535 68.723C67.214 64.8837 66.8943 60.4044 66.8943 55.2853V10.2798H82.8821Z" fill="#131313" />
      <path d="M155.745 86C149.492 86 144.056 84.9691 139.438 82.9072C134.819 80.8453 131.088 78.0369 128.246 74.482L137.519 64.2438C140.219 67.2299 143.168 69.434 146.366 70.856C149.634 72.2779 152.938 72.9889 156.278 72.9889C160.115 72.9889 163.029 72.1357 165.018 70.4294C167.008 68.723 168.003 66.2701 168.003 63.0706C168.003 60.44 167.221 58.4492 165.658 57.0983C164.166 55.7475 161.607 54.7876 157.984 54.2188L150.203 52.9391C143.523 51.8015 138.691 49.3486 135.707 45.5803C132.723 41.741 131.23 37.084 131.23 31.6094C131.23 24.4284 133.575 18.8827 138.265 14.9723C142.955 10.9908 149.528 9 157.984 9C163.739 9 168.749 9.88873 173.012 11.6662C177.276 13.4437 180.722 15.861 183.351 18.9183L174.291 29.0499C172.302 26.8458 169.957 25.1394 167.257 23.9307C164.556 22.651 161.501 22.0111 158.09 22.0111C150.913 22.0111 147.325 24.9617 147.325 30.8629C147.325 33.4224 148.107 35.3421 149.67 36.6219C151.304 37.9017 153.933 38.8615 157.557 39.5014L165.338 40.8878C171.378 41.9543 176.032 44.2295 179.301 47.7133C182.569 51.1971 184.204 55.8897 184.204 61.7909C184.204 65.2747 183.6 68.5097 182.392 71.4958C181.184 74.4109 179.372 76.9705 176.956 79.1745C174.54 81.3075 171.555 82.9783 168.003 84.187C164.521 85.3957 160.435 86 155.745 86Z" fill="#131313" />
      <path d="M219.655 86C213.402 86 207.966 84.9691 203.347 82.9072C198.729 80.8453 194.998 78.0369 192.156 74.482L201.429 64.2438C204.129 67.2299 207.078 69.434 210.276 70.856C213.544 72.2779 216.848 72.9889 220.188 72.9889C224.025 72.9889 226.938 72.1357 228.928 70.4294C230.918 68.723 231.912 66.2701 231.912 63.0706C231.912 60.44 231.131 58.4492 229.568 57.0983C228.075 55.7475 225.517 54.7876 221.893 54.2188L214.113 52.9391C207.433 51.8015 202.601 49.3486 199.617 45.5803C196.633 41.741 195.14 37.084 195.14 31.6094C195.14 24.4284 197.485 18.8827 202.175 14.9723C206.865 10.9908 213.438 9 221.893 9C227.649 9 232.659 9.88873 236.922 11.6662C241.185 13.4437 244.632 15.861 247.261 18.9183L238.201 29.0499C236.211 26.8458 233.867 25.1394 231.166 23.9307C228.466 22.651 225.411 22.0111 222 22.0111C214.823 22.0111 211.235 24.9617 211.235 30.8629C211.235 33.4224 212.016 35.3421 213.58 36.6219C215.214 37.9017 217.843 38.8615 221.467 39.5014L229.248 40.8878C235.288 41.9543 239.942 44.2295 243.211 47.7133C246.479 51.1971 248.114 55.8897 248.114 61.7909C248.114 65.2747 247.51 68.5097 246.302 71.4958C245.094 74.4109 243.282 76.9705 240.866 79.1745C238.45 81.3075 235.465 82.9783 231.912 84.187C228.431 85.3957 224.345 86 219.655 86Z" fill="#131313" />
      <path d="M299.126 84.7202L294.437 66.8033H274.079L269.496 84.7202H253.295L273.439 10.2798H296.036L316.18 84.7202H299.126ZM284.737 25.7438H283.885L276.637 53.8989H291.985L284.737 25.7438Z" fill="#131313" />
      <path d="M362.61 51.5526L363.463 30.7562H362.503L348.647 69.0429L334.791 30.7562H333.832L334.685 51.5526V84.7202H320.828V10.2798H339.694L348.86 35.3421H349.713L358.88 10.2798H376.466V84.7202H362.61V51.5526Z" fill="#131313" />
      <path d="M426.946 84.7202L422.256 66.8033H401.899L397.315 84.7202H381.114L401.259 10.2798H423.855L444 84.7202H426.946ZM412.557 25.7438H411.704L404.457 53.8989H419.805L412.557 25.7438Z" fill="#131313" />
    </svg>
  );
}

function FlyArrow() {
  const arrow = (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
  const ease = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";

  return (
    <span
      className="relative block flex-shrink-0 overflow-hidden"
      style={{ width: "max(13px, 5cqw)", height: "max(13px, 5cqw)" }}
      aria-hidden
    >
      <span
        className={`absolute inset-0 group-hover:translate-x-full group-hover:-translate-y-full group-active:translate-x-full group-active:-translate-y-full ${ease}`}
      >
        {arrow}
      </span>
      <span
        className={`absolute inset-0 -translate-x-full translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 group-active:translate-x-0 group-active:translate-y-0 ${ease}`}
      >
        {arrow}
      </span>
    </span>
  );
}

function LinkRow({
  link,
  index,
  last,
  hoveredIndex,
  setHoveredIndex,
}: {
  link: (typeof LINKS)[0];
  index: number;
  last: boolean;
  hoveredIndex: number | null;
  setHoveredIndex: (i: number | null) => void;
}) {
  const isHovered = hoveredIndex === index;
  const dimmed = hoveredIndex !== null && !isHovered;
  const external = link.href.startsWith("http");
  const on =
    "group-hover:text-[var(--main)] group-focus-visible:text-[var(--main)] group-active:text-[var(--main)]";

  return (
    <motion.a
      href={link.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group relative flex min-h-0 flex-1 items-center outline-none"
      style={{ gap: "3.6cqw", padding: "0 3.4cqw" }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHoveredIndex(index);
      }}
      onPointerLeave={() => setHoveredIndex(null)}
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible")) setHoveredIndex(index);
      }}
      onBlur={() => setHoveredIndex(null)}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: dimmed ? 0.35 : 1, y: 0 }}
      transition={{
        opacity: { duration: 0.25 },
        y: { delay: 0.5 + index * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
      }}
    >
      {!last && (
        <span
          className="pointer-events-none absolute bottom-0"
          style={{ left: "3.4cqw", right: "3.4cqw", height: 1, backgroundColor: soft(12) }}
        />
      )}
      <span
        className="pointer-events-none absolute bottom-0 origin-left scale-x-0 bg-[var(--main)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 group-active:scale-x-100"
        style={{ left: "3.4cqw", right: "3.4cqw", height: 1 }}
      />

      <span
        className={`block flex-shrink-0 transition-colors duration-300 ${on}`}
        style={{ width: "max(14px, 5.8cqw)", height: "max(14px, 5.8cqw)", color: soft(45) }}
      >
        {link.icon}
      </span>

      <span
        className={`flex-shrink-0 font-light leading-none tracking-tight text-[var(--ink)] transition-colors duration-300 ${on}`}
        style={{ fontSize: "max(13px, 7.4cqw)" }}
      >
        {link.label}
      </span>

      <span
        className="min-w-0 flex-1 truncate text-right font-light leading-none"
        style={{ fontSize: "max(9px, 3.3cqw)", color: soft(50) }}
      >
        {link.sub}
      </span>

      <span
        className={`transition-colors duration-300 ${on}`}
        style={{ color: soft(45) }}
      >
        <FlyArrow />
      </span>
    </motion.a>
  );
}

export default function LinktreeClient() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [looks, setLooks] = useState<{ light: Look; dark: Look } | null>(null);
  const isDark = useIsDark();
  const reduce = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    Promise.all([readLook(THEMES.light.src), readLook(THEMES.dark.src)]).then(([light, dark]) => {
      if (!cancelled) setLooks({ light, dark });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const [isMobile, setIsMobile] = useState(false);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const mode = isDark ? "dark" : "light";
  const theme = THEMES[mode];
  const look = looks ? looks[mode] : null;
  const inkSource = isMobile ? THEMES.light : theme;
  const inkLook = isMobile ? (looks ? looks.light : null) : look;
  const bg = theme.bg ?? look?.bg ?? "var(--background)";
  const ink = inkSource.ink ?? inkLook?.ink ?? (isMobile ? "#111111" : "var(--foreground)");
  const ready = isDark !== null && looks !== null && !!loaded[theme.src];
  const markLoaded = (src: string) => setLoaded((prev) => (prev[src] ? prev : { ...prev, [src]: true }));

  useEffect(() => {
    const body = document.body;
    const prev = body.style.backgroundColor;
    const prevTransition = body.style.transition;
    body.style.transition = "background-color 0.5s ease";
    body.style.backgroundColor = bg;
    return () => {
      body.style.backgroundColor = prev;
      body.style.transition = prevTransition;
    };
  }, [bg]);

  return (
    <main
      className="relative flex h-svh w-full items-center justify-center overflow-hidden transition-colors duration-500 lg:items-start"
      style={{ backgroundColor: bg }}
    >
      <div className="shrink-0">
      <motion.div
        className="relative aspect-[1448/1086] w-[max(100vw,calc(100svh_*_1.3334))] shrink-0 lg:w-[min(1448px,100vw,calc(100svh_*_1.3334))]"
        style={{ transformOrigin: "50% 0%" }}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: -56, rotate: 3.2 }}
        animate={ready ? { opacity: 1, y: 0, rotate: 0 } : undefined}
        transition={{
          opacity: { duration: 0.6 },
          y: { type: "spring", stiffness: 70, damping: 15 },
          rotate: { type: "spring", stiffness: 36, damping: 5, mass: 1.1 },
        }}
      >
        <motion.div
          className="relative h-full w-full"
          style={{ transformOrigin: "50% 0%" }}
          initial={{ rotate: 0 }}
          animate={reduce ? undefined : { rotate: [0, 0.35, 0, -0.35, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        >
          {isDark !== null && (
            <Image
              key={theme.src}
              src={theme.src}
              alt="Event badge"
              width={BADGE_W}
              height={BADGE_H}
              priority
              unoptimized
              draggable={false}
              onLoad={() => markLoaded(theme.src)}
              onError={() => markLoaded(theme.src)}
              className="pointer-events-none h-auto w-full select-none"
            />
          )}

          {ready && (
          <div
            className="absolute"
            style={{ ...CARD_STYLE, "--ink": ink } as CSSProperties}
          >
          <div className="flex h-full flex-col" style={{ padding: "5cqw 1.6cqw 4cqw" }}>
            <div
              className="flex flex-col"
              style={{ paddingInline: "3.4cqw", paddingBottom: "6cqw", gap: "8cqw" }}
            >
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Logo className="mx-auto block h-auto" style={{ width: "86cqw" }} />
                </motion.div>
              </div>

              <motion.div
                className="flex items-center justify-between font-light leading-none"
                style={{ fontSize: "max(11px, 5.2cqw)" }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <span style={{ color: "var(--ink)" }}>
                  Software <span style={{ color: "var(--main)" }}>Engineer</span>
                </span>
                <span className="flex items-center" style={{ gap: "1.8cqw", color: soft(60) }}>
                  <span
                    className="relative block flex-shrink-0 rounded-full bg-[var(--main)]"
                    style={{ width: "max(6px, 1.9cqw)", height: "max(6px, 1.9cqw)" }}
                  >
                    <span className="absolute inset-0 animate-ping rounded-full bg-[var(--main)] opacity-60" />
                  </span>
                  Online
                </span>
              </motion.div>
            </div>

            <div
              className="flex min-h-0 flex-1 flex-col"
              style={{ borderTop: `1px solid ${soft(12)}`, marginInline: "3.4cqw" }}
            >
              <div className="-mx-[3.4cqw] flex min-h-0 flex-1 flex-col">
                {LINKS.map((link, i) => (
                  <LinkRow
                    key={link.href}
                    link={link}
                    index={i}
                    last={i === LINKS.length - 1}
                    hoveredIndex={hoveredIndex}
                    setHoveredIndex={setHoveredIndex}
                  />
                ))}
              </div>
            </div>
          </div>
          </div>
          )}
        </motion.div>
      </motion.div>
      </div>
    </main>
  );
}