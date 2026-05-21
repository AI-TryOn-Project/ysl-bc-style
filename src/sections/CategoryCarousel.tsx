import { motion } from "framer-motion";
import { BlurReveal, CtaLabel, LetterBlurReveal } from "@/components";
import { CATEGORIES } from "@/data/constants";
import type { SectionProps } from "@/types";

export function CategoryCarousel({ active }: SectionProps) {
  return (
    <div className="flex h-full items-center bg-[#d9d0bd] px-4 py-20 md:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 text-center">
          <BlurReveal active={active}>
            <p className="text-sm uppercase tracking-[0.22em] text-stone-500">
              Boutique Guide
            </p>
          </BlurReveal>
          <LetterBlurReveal
            active={active}
            text="Choose your entrance"
            className="mt-3 font-serif text-4xl text-stone-950 md:text-6xl"
            delay={0.08}
            stagger={0.024}
          />
          <BlurReveal
            active={active}
            delay={0.46}
            className="mx-auto mt-5 max-w-xl text-stone-700"
          >
            Hello. I can guide you by collection, mood, occasion, or a specific
            SKU.
          </BlurReveal>
        </div>

        <motion.div
          data-horizontal-scroll
          initial={false}
          animate={
            active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 32 }
          }
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex snap-x gap-3 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORIES.map(({ title, img, skus }, index) => (
            <motion.button
              key={title}
              initial={false}
              animate={
                active
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 26, filter: "blur(12px)" }
              }
              transition={{ duration: 0.62, delay: index * 0.055 }}
              className="group min-w-[230px] snap-center text-left md:min-w-[300px]"
            >
              <div className="aspect-[4/5] overflow-hidden bg-stone-300">
                <img
                  src={img}
                  alt={title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <CtaLabel>{title}</CtaLabel>
              <div className="mt-2 flex flex-wrap gap-1.5 px-1">
                {skus.map((sku) => (
                  <span
                    key={sku}
                    className="rounded-full bg-stone-950/5 px-2 py-1 text-[10px] text-stone-500"
                  >
                    SKU {sku}
                  </span>
                ))}
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
