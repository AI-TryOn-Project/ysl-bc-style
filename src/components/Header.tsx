import { Menu, History, Heart, ShoppingBag } from "lucide-react";
import { IconButton } from "./IconButton";
import type { HeaderProps } from "@/types";

export function Header({ activeIndex }: HeaderProps) {
  const isLight = activeIndex === 1 || activeIndex === 2 || activeIndex === 5;

  return (
    <header
      className={`pointer-events-none fixed left-0 top-0 z-50 w-full transition-colors duration-500 ${
        isLight ? "text-stone-950" : "text-white"
      }`}
    >
      <div
        className={`absolute inset-x-0 top-0 h-36 transition-opacity duration-500 ${
          isLight
            ? "bg-gradient-to-b from-white/70 to-transparent opacity-80"
            : "bg-gradient-to-b from-black/55 to-transparent"
        }`}
      />
      <nav className="relative flex items-start justify-between px-5 py-5 md:px-10 md:py-9">
        <div className="pointer-events-auto flex flex-1 items-center gap-4">
          <IconButton>
            <Menu size={23} />
          </IconButton>
          <span className="hidden text-sm tracking-wide md:block">Menu</span>
        </div>

        <button className="pointer-events-auto origin-top text-center uppercase leading-none tracking-[0.28em]">
          <div className="font-serif text-[20px] md:text-[28px]">Brunello</div>
          <div className="mt-1 text-[10px] tracking-[0.45em] md:text-xs">Cucinelli</div>
        </button>

        <div className="pointer-events-auto flex flex-1 justify-end gap-3">
          <IconButton className="hidden md:grid">
            <History size={23} />
          </IconButton>
          <IconButton>
            <Heart size={23} />
          </IconButton>
          <IconButton>
            <ShoppingBag size={23} />
          </IconButton>
        </div>
      </nav>
    </header>
  );
}
