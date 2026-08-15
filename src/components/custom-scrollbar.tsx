"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";

const FULL_WIDTH_ROUTES = ["/linktree"];

export default function CustomScrollbar() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001,
  });

  const pathname = usePathname();

  if (FULL_WIDTH_ROUTES.includes(pathname)) return null;

  return (
    <>
      <style>{`
        html {
          scrollbar-width: none;
        }
        html::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <motion.div
        className="fixed hidden lg:flex right-[9%] top-1/2 -translate-y-1/2 z-50"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="relative overflow-hidden rounded-full"
          style={{ width: "0.3vw", height: "100px", backgroundColor: "var(--secondary)" }}
        >
          <motion.div
            className="absolute top-0 left-0 w-full rounded-full origin-top"
            style={{
              backgroundColor: "var(--main)",
              scaleY,
              height: "100%",
            }}
          />
        </div>
      </motion.div>
    </>
  );
}