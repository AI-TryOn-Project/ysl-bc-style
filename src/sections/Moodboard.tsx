import { useMemo } from "react";
import { motion } from "framer-motion";
import { BlurReveal, LetterBlurReveal } from "@/components";
import { LOOKS, PRODUCTS } from "@/data/constants";
import type { SectionProps } from "@/types";

export function Moodboard({ active }: SectionProps) {
  const board = useMemo(
    () => [LOOKS[6], PRODUCTS[0], PRODUCTS[1], LOOKS[7], PRODUCTS[2], PRODUCTS[3]],
    []
  );

  return (
    <div className="flex h-full items-center bg-[#d9d0bd] px-4 py-24 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 text-center">
          <BlurReveal active={active}>
            <p className="text-sm uppercase tracking-[0.22em] text-stone-500">
              Visual memory
            </p>
          </BlurReveal>
          <LetterBlurReveal
            active={active}
            text="Moodboard"
            className="mt-3 font-serif text-4xl text-stone-950 md:text-6xl"
            delay={0.08}
          />
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {board.map((item, index) => (
            <motion.div
              key={`${item.sku}-${index}`}
              initial={false}
              animate={
                active
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 26, filter: "blur(14px)" }
              }
              transition={{ duration: 0.62, delay: index * 0.045 }}
              className={`${
                index === 0 || index === 3
                  ? "md:col-span-2 md:row-span-2"
                  : ""
              } group relative aspect-[4/5] overflow-hidden bg-stone-300`}
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[10px] text-white/80 opacity-0 backdrop-blur-xl transition group-hover:opacity-100">
                SKU {item.sku}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
