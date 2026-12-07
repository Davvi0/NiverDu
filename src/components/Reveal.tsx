import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
export const cinemaEase = [0.23, 1, 0.32, 1] as const;
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={
        reduced
          ? false
          : {
              opacity: 0,
              transform: "translateY(36px)",
              clipPath: "inset(0 0 18% 0)",
            }
      }
      whileInView={{
        opacity: 1,
        transform: "translateY(0px)",
        clipPath: "inset(0 0 0% 0)",
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduced ? 0 : 1.15,
        delay: reduced ? 0 : delay,
        ease: cinemaEase,
      }}
    >
      {children}
    </motion.div>
  );
}
