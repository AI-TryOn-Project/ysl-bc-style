import { motion } from "framer-motion";
import type { BlurRevealProps } from "@/types";

export function BlurReveal({ active, children, className = "", delay = 0 }: BlurRevealProps) {
  return (
    <motion.div
      initial={false}
      animate={
        active
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 28, filter: "blur(18px)" }
      }
      transition={{ duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
