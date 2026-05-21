import { useEffect, useRef, useState, useCallback } from "react";
import { useReducedMotion } from "framer-motion";

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export interface UseNativeSnapScrollReturn {
  containerRef: React.RefObject<HTMLDivElement>;
  sectionRefs: React.MutableRefObject<(HTMLElement | null)[]>;
  activeIndex: number;
  goTo: (index: number, behavior?: ScrollBehavior) => void;
}

export function useNativeSnapScroll(sectionCount: number): UseNativeSnapScrollReturn {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const goTo = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const root = containerRef.current;
      const nextIndex = clamp(index, 0, sectionCount - 1);
      const node = sectionRefs.current[nextIndex];
      if (!root || !node) return;

      activeRef.current = nextIndex;
      setActiveIndex(nextIndex);

      root.scrollTo({
        top: node.offsetTop,
        behavior: prefersReducedMotion ? "auto" : behavior,
      });
    },
    [sectionCount, prefersReducedMotion]
  );

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!mostVisible) return;
        const nextIndex = Number(mostVisible.target.getAttribute("data-section-index"));
        if (Number.isNaN(nextIndex) || nextIndex === activeRef.current) return;

        activeRef.current = nextIndex;
        setActiveIndex(nextIndex);
      },
      {
        root,
        threshold: [0.45, 0.55, 0.7, 0.85],
      }
    );

    sectionRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [sectionCount]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        goTo(activeRef.current + 1);
      }
      if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        goTo(activeRef.current - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const onResize = () => {
      goTo(activeRef.current, "auto");
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [goTo]);

  return { containerRef, sectionRefs, activeIndex, goTo };
}
