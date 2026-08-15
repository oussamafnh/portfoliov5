"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const knownPrefixes = ["/blog/", "/blog", "/linktree"];
    const isKnown = knownPrefixes.some((p) => pathname.startsWith(p));
    if (!isKnown) {
      router.replace("/");
    }
  }, [router, pathname]);

  return null;
}