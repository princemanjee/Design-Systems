/**
 * Prism Design: component props, transcribed from the Astro components of
 * princemanjee/princerehman.com@398689e (src/components/*.astro).
 * These are Astro components, not a JS bundle: the types document the
 * props each .astro file accepts. Every component also accepts children
 * (Astro <slot />) where noted.
 */

export type SpaceKey = "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";

/** Universal frosted-glass surface. Children: slot. */
export interface GlassPanelProps {
  size?: "sm" | "md" | "lg" | "xl"; // default "lg"
  framed?: boolean; // default false
  padded?: boolean; // default true
  class?: string;
}

/** The only button. Children: label. Extra attributes are forwarded. */
export interface GlassButtonProps {
  href?: string; // renders <a> when set
  variant?: "primary" | "secondary" | "emerald" | "oz"; // default "secondary"
  size?: "sm" | "md" | "lg"; // default "md"
  type?: "button" | "submit" | "reset"; // default "button"
  class?: string;
  [attr: string]: unknown;
}

/** Field wrapper. Children: one form control. */
export interface GlassFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  class?: string;
}

export interface GlassInputProps {
  type?: "text" | "email" | "tel" | "url" | "number" | "search" | "password"; // default "text"
  name: string;
  id?: string; // default = name
  value?: string | number;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  hasError?: boolean;
  size?: "sm" | "md" | "lg"; // default "md"
  autocomplete?: string;
  inputmode?: "text" | "email" | "tel" | "url" | "numeric" | "decimal" | "search";
  pattern?: string;
  minlength?: number;
  maxlength?: number;
  min?: string | number;
  max?: string | number;
  step?: string | number;
  ariaDescribedBy?: string;
  class?: string;
}

export interface GlassSelectOption { value: string; label: string; }
export interface GlassSelectProps {
  name: string;
  id?: string;
  value?: string;
  placeholder?: string;
  options: GlassSelectOption[];
  required?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  size?: "sm" | "md" | "lg"; // default "md"
  ariaDescribedBy?: string;
  class?: string;
}

export interface GlassTextareaProps {
  name: string;
  id?: string;
  value?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  hasError?: boolean;
  rows?: number; // default 5
  cols?: number;
  resize?: "none" | "vertical" | "horizontal" | "both"; // default "vertical"
  minlength?: number;
  maxlength?: number;
  autocomplete?: string;
  ariaDescribedBy?: string;
  class?: string;
}

/** Layout: centered max-width wrapper. Children: slot. */
export interface ContainerProps {
  size?: "sm" | "md" | "lg" | "xl" | "2xl"; // default "lg"
  as?: "div" | "section" | "article" | "main" | "header" | "footer";
  class?: string;
}

/** Layout: flex stack with token gap. Children: slot. */
export interface StackProps {
  direction?: "vertical" | "horizontal"; // default "vertical"
  gap?: SpaceKey; // default "md"
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  wrap?: boolean;
  as?: "div" | "section" | "article" | "ul" | "ol" | "nav" | "header" | "footer";
  class?: string;
}

/** Layout: grid, fixed columns or auto-fit by min width. Children: slot. */
export interface GridProps {
  columns?: 1 | 2 | 3 | 4 | 5 | 6;
  min?: string; // e.g. "280px"
  gap?: SpaceKey; // default "lg"
  as?: "div" | "section" | "ul" | "ol";
  class?: string;
}

export interface BrandMarkProps {
  size?: "sm" | "md" | "lg" | "xl" | "hero"; // default "md"
  class?: string;
  ariaLabel?: string; // default "P. R. Manjee brand mark"
}

export interface BrandNameProps {
  variant?: "full" | "short" | "initials"; // default "full"
  size?: "xs" | "sm" | "md" | "lg" | "xl"; // default "lg"
  inline?: boolean;
  as?: "span" | "h1" | "h2" | "div"; // default "span"
}

export interface PageHeaderProps {
  pageTitle?: string;
  meta?: string;
}

/** Hero: no props, fixed copy. */
export interface HeroProps {}

export interface Fact { label: string; value: string | string[]; }
export interface FactsPanelProps {
  facts: Fact[];
  title?: string;
}

export type CaseStudyAvailability = "open-source" | "commercial-preserved";
export interface TechDecision { choice: string; rationale: string; }
export interface RoleInfo { description: string; timeframe: string; }
export interface ScreenshotInfo { src: string; alt: string; caption?: string; }
export interface DownloadInfo { url: string; filename: string; label: string; description?: string; fileSize?: string; }

export interface CaseStudyData {
  slug: string;
  title: string;
  tagline: string;
  briefDescription: string;
  problem: string;
  approach: string;
  status: string;
  techStack: string[];
  repoUrl?: string;
  availability: CaseStudyAvailability;
  navOrder: number;
}

export interface CaseStudyCardProps {
  caseStudy: CaseStudyData;
}

export interface CaseStudyProps {
  title: string;
  tagline: string;
  problem: string;
  approach: string;
  status: string;
  techStack: string[];
  repoUrl?: string;
  availability?: CaseStudyAvailability; // default "open-source"
  accentColor?: string;
  features?: string[];
  techDecisions?: TechDecision[];
  role?: RoleInfo;
  architectureDiagramUrl?: string;
  architectureDiagramAlt?: string;
  screenshots?: ScreenshotInfo[];
  downloads?: DownloadInfo[];
  layout?: "standard" | "wide" | "multicol" | "twopane"; // default "twopane"
}

/** Site chrome, no props: Nav, MobileNav, Footer, PrismPanel. */
export interface NavProps {}
export interface MobileNavProps {}
export interface FooterProps {}
export interface PrismPanelProps {}

export interface TokenUsageProps {
  token: string; // e.g. "--accent-royal"
  collapsedByDefault?: boolean; // default true
}

/** TechTag is a global CSS class (.tech-tag, .tech-tag--accent), not a component. */
export interface TechTagClasses { base: "tech-tag"; accent: "tech-tag--accent"; }
