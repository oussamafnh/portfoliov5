"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let rafId: number;
    let mouseX = -200;
    let mouseY = -200;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      setIsVisible(true);

      const target = e.target as Element;
      const clickable = target.closest(
        'a, button, [role="button"], input, textarea, select, label, [tabindex], [onclick]'
      );
      setIsPointer(!!clickable);
    };

    const onMouseLeave = () => {
      mouseX = -200;
      mouseY = -200;
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    const loop = () => {
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      rafId = requestAnimationFrame(loop);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    rafId = requestAnimationFrame(loop);

    document.documentElement.style.cursor = "none";

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(rafId);
      document.documentElement.style.cursor = "";
      setIsVisible(false);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          * { cursor: none !important; }
        }

        .cursor-root {
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: 99999;
          will-change: transform;
        }

        .cursor-inner {
          position: relative;
          width: 22px;
          height: 22px;
        }

        .cursor-svg {
          position: absolute;
          top: 0;
          left: 0;
          transition: opacity 0.15s ease;
        }

        .cursor-svg.active {
          opacity: 1;
        }
        .cursor-svg.inactive {
          opacity: 0;
        }

        .cursor-root.hidden .cursor-svg {
          opacity: 0 !important;
        }

        .cursor-path {
          fill: #111111;
          stroke: #F6F6F4;
        }

        .dark .cursor-path {
          fill: #F6F6F4;
          stroke: #111111;
        }
      `}</style>

      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`cursor-root${!isVisible ? " hidden" : ""}`}
      >
        <div className="cursor-inner">

          <svg
            height="22"
            viewBox="0 0 121 115"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`cursor-svg ${isPointer ? "inactive" : "active"}`}
          >
            <path
              d="M117.135 44.1338L79.6855 59.1709C73.0293 61.8422 67.7497 67.11 65.0713 73.7588L49.918 111.355L3.1416 3.00195L117.135 44.1338ZM0.642578 0.756836L0.603516 0.836914L0.608398 0.827148L0.641602 0.757812L0.642578 0.756836Z"
              className="cursor-path"
              strokeWidth="4"
            />
          </svg>

          <svg
            height="22"
            viewBox="0 0 104 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`cursor-svg ${isPointer ? "active" : "inactive"}`}
            style={{ marginLeft: "-7px", marginTop: "-2px" }}
          >
            <path
              d="M38.8096 2C44.7279 2 49.6619 7.00395 49.6621 13.2949V32.2207L52.4092 31.1143C53.6144 30.6288 54.9024 30.3633 56.2314 30.3633C61.2107 30.3633 65.6311 33.9385 66.9619 38.7148L67.5684 40.8916L69.6553 40.0254C70.895 39.5111 72.242 39.2266 73.6533 39.2266C78.8318 39.2266 83.2506 43.0494 84.2803 48.2285L84.7471 50.5742L86.9727 49.7002C88.162 49.2333 89.4466 48.9766 90.7891 48.9766C96.7076 48.9766 101.642 53.9813 101.642 60.2725V63.502H101.659L101.676 86.0205C101.675 103.729 87.8407 118 71.0029 118H48.1543C39.1385 118 32.0259 113.044 27.001 107.739C22.6145 103.108 19.9896 98.3839 19.2783 97.0244L19.0908 96.6582L3.13574 63.2559C0.523476 57.788 2.57856 51.1183 7.63379 48.1162L8.13281 47.8369C11.0929 46.2803 14.1509 46.1467 17.082 47.3926V47.3916C19.768 48.5338 22.2169 50.8197 24.3633 53.6553L27.958 58.4043V13.2949C27.9582 7.00401 32.8913 2.00009 38.8096 2Z"
              className="cursor-path"
              strokeWidth="4"
            />
          </svg>

        </div>
      </div>
    </>
  );
}