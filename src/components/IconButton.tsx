import type { IconButtonProps } from "@/types";

export function IconButton({ children, className = "" }: IconButtonProps) {
  return (
    <button
      className={`grid h-10 w-10 place-items-center rounded-full transition hover:bg-current/10 ${className}`}
    >
      {children}
    </button>
  );
}
