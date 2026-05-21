import { ChevronRight } from "lucide-react";
import type { CtaLabelProps } from "@/types";

export function CtaLabel({ children }: CtaLabelProps) {
  return (
    <div className="group/label mt-3 flex items-center gap-1 overflow-hidden px-1 text-[15px] text-stone-900">
      <span className="grid overflow-hidden">
        <span className="transition-transform duration-300 group-hover/label:-translate-y-full">
          {children}
        </span>
        <span className="transition-transform duration-300 group-hover/label:-translate-y-full">
          Explore
        </span>
      </span>
      <ChevronRight
        size={17}
        className="transition-transform duration-300 group-hover/label:translate-x-1"
      />
    </div>
  );
}
