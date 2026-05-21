import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Plus } from "lucide-react";
import { PROMPT_STATES } from "@/data/constants";
import type { PromptBarProps } from "@/types";

export function PromptBar({ activeIndex }: PromptBarProps) {
  const scene = PROMPT_STATES[activeIndex] ?? PROMPT_STATES[0];
  const [value, setValue] = useState(scene.value);

  useEffect(() => {
    setValue(scene.value);
  }, [scene.value]);

  const isProductScene = activeIndex === 5;

  const chipLabel = (chip: string): string => {
    return chip.match(/^261|^BC-|^HOME|^FRAG|^KIDS/) ? `SKU ${chip}` : chip;
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4 md:px-10 md:pb-9">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 210, damping: 26 }}
        className={`pointer-events-auto flex w-full flex-col overflow-hidden rounded-[32px] border p-2 shadow-2xl backdrop-blur-2xl transition-colors duration-500 ${
          isProductScene
            ? "max-w-4xl border-stone-900/10 bg-white/82 text-stone-950"
            : "max-w-2xl border-white/15 bg-black/35 text-white"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.eyebrow}
            initial={{ opacity: 0, y: 8, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(10px)" }}
            transition={{ duration: 0.32 }}
            className={`px-4 pb-1 pt-2 text-[11px] uppercase tracking-[0.22em] ${
              isProductScene ? "text-stone-500" : "text-white/55"
            }`}
          >
            {scene.eyebrow}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-3">
          <button
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition ${
              isProductScene
                ? "bg-stone-950 text-white hover:bg-stone-800"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            <Plus size={22} />
          </button>

          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Show me what's new"
            className={`h-12 min-w-0 flex-1 bg-transparent text-base outline-none ${
              isProductScene
                ? "placeholder:text-stone-400"
                : "placeholder:text-white/55"
            }`}
          />

          <button
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition ${
              isProductScene
                ? "bg-stone-950 text-white hover:bg-stone-800"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            <ArrowUp size={22} />
          </button>
        </div>

        <AnimatePresence mode="popLayout">
          {scene.chips?.length > 0 && (
            <motion.div
              key={scene.chips.join("-")}
              initial={{ opacity: 0, height: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
              exit={{ opacity: 0, height: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap gap-2 px-2 pb-2 pt-2"
            >
              {scene.chips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => setValue(`${value} ${chip}`.trim())}
                  className={`rounded-full px-3 py-1.5 text-xs transition ${
                    isProductScene
                      ? "bg-stone-950/5 text-stone-700 hover:bg-stone-950/10"
                      : "bg-white/10 text-white/68 hover:bg-white/18 hover:text-white"
                  }`}
                >
                  {chipLabel(chip)}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
