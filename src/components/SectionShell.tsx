import type { SectionShellProps } from "@/types";

export function SectionShell({ children, index, sectionRefs, className = "" }: SectionShellProps) {
  return (
    <section
      ref={(node) => {
        sectionRefs.current[index] = node;
      }}
      data-section-index={index}
      className={`relative h-dvh snap-start overflow-hidden ${className}`}
    >
      {children}
    </section>
  );
}
