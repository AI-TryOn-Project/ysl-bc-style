import { motion, useReducedMotion } from "framer-motion";
import type { LetterBlurRevealProps } from "@/types";

export function LetterBlurReveal({
  active,
  text,
  className = "",
  delay = 0,
  stagger = 0.026,
}: LetterBlurRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  let charIndex = 0;

  return (
    <span className={`block ${className}`} aria-label={text}>
      {text.split(/(\s+)/).map((word, wordIndex) => {
        if (/^\s+$/.test(word)) {
          return <span key={`space-${wordIndex}`}> </span>;
        }

        return (
          <span key={`${word}-${wordIndex}`} className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, index) => {
              const currentIndex = charIndex++;
              return (
                <motion.span
                  key={`${char}-${index}-${currentIndex}`}
                  aria-hidden="true"
                  className="inline-block will-change-transform"
                  initial={false}
                  animate={
                    active
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: 18, filter: "blur(16px)" }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.64,
                    delay: prefersReducedMotion ? 0 : delay + currentIndex * stagger,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
