import { motion } from "framer-motion";
import { LetterBlurReveal, BlurReveal } from "@/components";
import { CAMPAIGN_IMAGE, SUGGESTIONS } from "@/data/constants";
import type { SectionProps } from "@/types";

export function PromptSuggestion({ active }: SectionProps) {
  return (
    <div className="relative flex h-full flex-col items-center justify-between overflow-hidden px-6 py-28 text-center text-white">
      <motion.img
        src={CAMPAIGN_IMAGE}
        className="absolute inset-0 h-full w-full object-cover"
        alt="Campaign background"
        initial={false}
        animate={
          active
            ? { scale: 1.02, filter: "blur(0px)" }
            : { scale: 1.08, filter: "blur(12px)" }
        }
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-black/40" />
      <div />
      <div className="relative">
        <LetterBlurReveal
          active={active}
          text="Let yourself be inspired"
          className="font-serif text-5xl md:text-7xl"
          delay={0.04}
          stagger={0.022}
        />
        <BlurReveal active={active} delay={0.56}>
          <p className="mt-4 text-white/75">
            Select a suggestion or start prompting
          </p>
        </BlurReveal>
      </div>
      <div className="relative flex max-w-3xl flex-col items-center gap-3">
        {SUGGESTIONS.map((suggestion, index) => (
          <motion.button
            key={suggestion}
            initial={false}
            animate={
              active
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 20, filter: "blur(10px)" }
            }
            transition={{ duration: 0.55, delay: index * 0.07 }}
            className="rounded-full border border-white/15 bg-black/35 px-5 py-3 text-sm text-white/70 backdrop-blur-2xl transition hover:text-white"
          >
            {suggestion}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
