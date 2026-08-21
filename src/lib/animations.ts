// Shared Framer Motion easing constants — matches reference site's easing system
export const easeSnappy = [0.16, 1, 0.3, 1] as const;
export const easeOutQuint = [0.22, 1, 0.36, 1] as const;
export const easeInOutExpo = [0.87, 0, 0.13, 1] as const;
export const easeOutExtreme = [0.19, 1, 0.22, 1] as const;
export const easeInOutDramatic = [0.83, 0, 0.17, 1] as const;
export const easeLinkHover = [0.83, 0, 0.17, 1] as const;

// Reusable variants
export const fadeUpVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: easeSnappy },
  },
};

export const staggerContainer = (stagger = 0.12, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const lineReveal = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.1, ease: easeOutQuint },
  },
};

export const imageReveal = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.0, ease: easeOutQuint },
  },
};
