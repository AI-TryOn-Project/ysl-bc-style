import type { PageDotsProps } from "@/types";

export function PageDots({ activeIndex, goTo, total }: PageDotsProps) {
  return (
    <div className="pointer-events-auto fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-2 md:flex">
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={() => goTo(index)}
          className={`h-8 w-8 rounded-full border transition ${
            activeIndex === index
              ? "border-white/70 bg-white/20 shadow-lg backdrop-blur-xl"
              : "border-white/15 bg-black/10 backdrop-blur-xl hover:bg-white/10"
          }`}
          aria-label={`Go to section ${index + 1}`}
        >
          <span
            className={`mx-auto block rounded-full transition-all ${
              activeIndex === index ? "h-2 w-2 bg-white" : "h-1 w-1 bg-white/55"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
