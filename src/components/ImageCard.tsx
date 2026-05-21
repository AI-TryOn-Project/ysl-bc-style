import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { CtaLabel } from "./CtaLabel";
import type { ImageCardProps } from "@/types";

export function ImageCard({ item, product = false, delay = 0, active = true }: ImageCardProps) {
  return (
    <motion.button
      initial={false}
      animate={active ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 24, filter: "blur(12px)" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative w-full px-1 text-left"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-300">
        <img
          src={item.img}
          alt={item.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 to-transparent opacity-0 transition group-hover:opacity-100" />
        <span className="absolute left-3 top-3 rounded-full bg-black/30 px-2.5 py-1 text-[10px] text-white/85 opacity-0 backdrop-blur-xl transition group-hover:opacity-100">
          SKU {item.sku}
        </span>
        {product && (
          <button className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-black/35 text-white backdrop-blur-xl">
            <Heart size={16} />
          </button>
        )}
      </div>
      <div className="px-2">
        <CtaLabel>{item.title}</CtaLabel>
        <p className="mt-1 px-1 text-xs text-stone-500">SKU {item.sku}</p>
      </div>
    </motion.button>
  );
}
