import { ImageCard, LetterBlurReveal, BlurReveal } from "@/components";
import { PRODUCTS } from "@/data/constants";
import type { SectionProps } from "@/types";

export function ProductSelection({ active }: SectionProps) {
  return (
    <div className="h-full overflow-hidden bg-[#d9d0bd] px-4 pb-24 pt-24 md:px-10 md:pt-28">
      <header className="mb-10 text-center text-stone-900">
        <LetterBlurReveal
          active={active}
          text="Elegant Blazer Selection"
          className="font-serif text-4xl md:text-6xl"
          delay={0.06}
          stagger={0.018}
        />
        <BlurReveal active={active} delay={0.55} className="mt-4 text-stone-700">
          Curated quiet elegance, with SKU-level interaction
        </BlurReveal>
      </header>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5">
        {PRODUCTS.map((item, index) => (
          <ImageCard
            key={item.title}
            item={item}
            product
            delay={index * 0.04}
            active={active}
          />
        ))}
      </div>
    </div>
  );
}
