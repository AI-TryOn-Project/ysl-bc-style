import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { LetterBlurReveal } from "@/components";
import { IMMERSIVE_IMAGE } from "@/data/constants";
import type { SectionProps } from "@/types";

export function ImmersiveText({ active }: SectionProps) {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden text-white">
      <motion.img
        initial={false}
        animate={
          active
            ? { scale: 1.02, opacity: 1 }
            : { scale: 1.045, opacity: 0.92 }
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover"
        src={IMMERSIVE_IMAGE}
        alt="Immersive boutique atmosphere"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="relative max-w-5xl px-8 text-center font-serif text-4xl leading-tight md:text-7xl">
        <motion.div
          initial={false}
          animate={
            active ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
          }
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <Sparkles className="mx-auto mb-8 opacity-80" />
        </motion.div>
        <LetterBlurReveal
          active={active}
          text="Gentleness, harmony, and balance: timeless ideals that nurture the elegance of the spirit."
          delay={0.04}
          stagger={0.007}
        />
      </div>
    </div>
  );
}
