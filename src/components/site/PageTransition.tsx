import { AnimatePresence, motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import { easeInOutExpo } from "@/lib/animations";

/**
 * Page transition overlay — slides up from bottom on navigation,
 * matching the reference site's clip-path: inset() reveal pattern.
 */
export function PageTransition() {
  const routerState = useRouterState();
  const isLoading = routerState.status === "pending";

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-transition"
          className="fixed inset-0 z-[9000] pointer-events-none flex items-center justify-center"
          style={{ backgroundColor: "var(--color-secondary)" }}
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.65, ease: easeInOutExpo }}
        >
          <span
            className="font-display text-primary"
            style={{ fontSize: "clamp(2rem, 6vw, 5rem)", letterSpacing: "-0.02em" }}
          >
            REYLIM
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
