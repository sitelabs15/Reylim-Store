import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easeInOutExpo, easeOutQuint } from "@/lib/animations";

// Reylim product images cycle during preloader — using existing assets
import ugc1 from "@/assets/ugc-1.jpg";
import ugc2 from "@/assets/ugc-2.jpg";
import ugc3 from "@/assets/ugc-3.jpg";
import heroImg from "@/assets/hero-main.jpg";
import velcroImg from "@/assets/velcro-system.jpg";
import communityImg from "@/assets/community.jpg";

const IMAGES = [ugc1, ugc2, ugc3, heroImg, velcroImg, communityImg];
const CYCLE_MS = 160; // time between image swaps in preloader

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Cycle images rapidly
    const interval = setInterval(() => {
      setImgIdx((i) => (i + 1) % IMAGES.length);
    }, CYCLE_MS);

    // After ~1.5s of cycling, finish
    const timeout = setTimeout(() => {
      clearInterval(interval);
      setDone(true);
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-secondary text-secondary-foreground preloader-overlay"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.9, ease: easeInOutExpo },
          }}
        >
          {/* Cycling product image */}
          <div className="relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={imgIdx}
                src={IMAGES[imgIdx]}
                alt=""
                className="absolute aspect-[9/12] w-[30vw] md:w-[12vw] object-cover rounded-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.08 }}
              />
            </AnimatePresence>

            {/* Brand wordmark centered */}
            <motion.div
              className="relative z-10 overflow-hidden"
              animate={{ opacity: [1, 0.7, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <span
                className="font-display text-primary mix-blend-difference"
                style={{ fontSize: "clamp(3rem, 8vw, 6rem)", letterSpacing: "-0.02em" }}
              >
                REYLIM
              </span>
            </motion.div>
          </div>

          {/* Counter — like reference's "000" */}
          <motion.div
            className="absolute bottom-[15%] right-6 text-2xl font-bold tabular-nums opacity-60"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            {String(imgIdx).padStart(3, "0")}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
