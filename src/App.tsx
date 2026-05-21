import {
  Header,
  PromptBar,
  PageDots,
  SectionShell,
} from "@/components";
import {
  Hero,
  CategoryCarousel,
  LookGrid,
  ImmersiveText,
  Moodboard,
  ProductSelection,
  PromptSuggestion,
} from "@/sections";
import { useNativeSnapScroll } from "@/hooks/useNativeSnapScroll";

const sections = [
  Hero,
  CategoryCarousel,
  LookGrid,
  ImmersiveText,
  Moodboard,
  ProductSelection,
  PromptSuggestion,
];

export default function App() {
  const { containerRef, sectionRefs, activeIndex, goTo } =
    useNativeSnapScroll(sections.length);

  return (
    <main
      ref={containerRef}
      className="h-dvh snap-y snap-proximity overflow-y-auto scroll-smooth overscroll-y-contain bg-[#d9d0bd] text-stone-950 selection:bg-stone-900 selection:text-white"
    >
      <Header activeIndex={activeIndex} />
      <PromptBar activeIndex={activeIndex} />
      <PageDots activeIndex={activeIndex} goTo={goTo} total={sections.length} />

      {sections.map((Component, index) => (
        <SectionShell key={index} index={index} sectionRefs={sectionRefs}>
          <Component active={activeIndex === index} />
        </SectionShell>
      ))}
    </main>
  );
}
