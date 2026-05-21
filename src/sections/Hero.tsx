import { BlurReveal, LetterBlurReveal } from "@/components";
import { HERO_VIDEO } from "@/data/constants";
import type { SectionProps } from "@/types";

export function Hero({ active }: SectionProps) {
  return (
    <div className="relative h-full bg-[#c9bda8] text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-black/25 md:bg-black/15" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/45 to-transparent" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 pb-32 pt-28 text-center">
        <LetterBlurReveal
          active={active}
          text="Welcome"
          className="font-serif text-6xl italic md:text-8xl"
          stagger={0.06}
        />
        <BlurReveal
          active={active}
          delay={0.32}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl"
        >
          Immerse yourself in a harmonious digital boutique experience inspired
          by quiet elegance.
        </BlurReveal>
        <BlurReveal
          active={active}
          delay={0.46}
          className="mt-10 text-xs uppercase tracking-[0.28em] text-white/60"
        >
          Scroll gently to explore
        </BlurReveal>
      </div>
    </div>
  );
}
