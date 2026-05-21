export interface CategoryItem {
  title: string;
  img: string;
  skus: string[];
}

export interface LookItem {
  title: string;
  sku: string;
  img: string;
}

export interface ProductItem {
  title: string;
  sku: string;
  img: string;
}

export interface PromptState {
  eyebrow: string;
  value: string;
  chips: string[];
}

export interface SectionProps {
  active: boolean;
}

export interface ImageCardProps {
  item: LookItem | ProductItem;
  product?: boolean;
  delay?: number;
  active?: boolean;
}

export interface BlurRevealProps {
  active: boolean;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export interface LetterBlurRevealProps {
  active: boolean;
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

export interface PageDotsProps {
  activeIndex: number;
  goTo: (index: number) => void;
  total: number;
}

export interface SectionShellProps {
  children: React.ReactNode;
  index: number;
  sectionRefs: React.MutableRefObject<(HTMLElement | null)[]>;
  className?: string;
}

export interface HeaderProps {
  activeIndex: number;
}

export interface PromptBarProps {
  activeIndex: number;
}

export interface IconButtonProps {
  children: React.ReactNode;
  className?: string;
}

export interface CtaLabelProps {
  children: React.ReactNode;
}
