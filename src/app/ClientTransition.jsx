"use client";

import { useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function ClientTransition({ children }) {
  const pathname = usePathname();
  const prevPath = useRef(pathname);

  // Calculate depth based on URL segments
  const prevDepth = prevPath.current.split("/").filter(Boolean).length;
  const currDepth = pathname.split("/").filter(Boolean).length;

  const direction = currDepth > prevDepth ? "forward" : "back";

  useEffect(() => {
    prevPath.current = pathname;
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ x: direction === "forward" ? 200 : -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: direction === "forward" ? -200 : 200, opacity: 0 }}
        transition={{ duration: 0.38, ease: "easeInOut" }}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
