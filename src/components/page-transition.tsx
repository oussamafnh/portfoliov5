"use client";

import { useEffect } from "react";
import type { MouseEvent } from "react";
import { useRouter } from "next/navigation";

let pending: (() => void) | null = null;

export function useTransitionNav() {
  const router = useRouter();

  return (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    doc.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          let timer: ReturnType<typeof setTimeout>;
          const done = () => {
            clearTimeout(timer);
            pending = null;
            resolve();
          };
          timer = setTimeout(done, 1500);
          pending = done;
          router.push(href);
        })
    );
  };
}

export function TransitionReady() {
  useEffect(() => {
    pending?.();
  }, []);
  return null;
}

export function TransitionStyle() {
  return (
    <style>{`
      ::view-transition-old(root),
      ::view-transition-new(root) {
        animation-duration: 0.5s;
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
      }
      ::view-transition-group(*) {
        animation-duration: 0.7s;
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
      }
    `}</style>
  );
}
