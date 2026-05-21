import { BlurReveal, ImageCard, LetterBlurReveal } from "@/components";
import { LOOKS } from "@/data/constants";
import type { SectionProps } from "@/types";

export function LookGrid({ active }: SectionProps) {
  return (
    <div className="h-full overflow-hidden bg-[#d9d0bd] px-1 pb-20 pt-24 md:pt-28">
      <div className="mx-auto mb-8 max-w-7xl px-4 text-stone-950 md:px-8">
        <LetterBlurReveal
          active={active}
          text="Complete looks"
          className="font-serif text-4xl md:text-6xl"
          delay={0.06}
        />
        <BlurReveal active={active} delay={0.4} className="mt-3 max-w-xl text-stone-600">
          Each card keeps an explicit SKU so the prompt box can become an actual
          shopping command.
        </BlurReveal>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-1 gap-y-6 md:grid-cols-3 md:gap-y-10">
        {LOOKS.slice(0, 6).map((item, index) => (
          <ImageCard
            key={item.img}
            item={item}
            delay={index * 0.04}
            active={active}
          />
        ))}
      </div>
    </div>
  );
}
