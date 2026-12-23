// ─────────────────────────────────────────────────────────────
//  Shared shape of a full case-study page (Lumen, Future Cast, …).
//  Each project has its own file (lumen.ts, futurecast.ts) and its images in public/media/<folder>/.
//  Images are lossless WebP; strip screens also have a small "-s" preview.
// ─────────────────────────────────────────────────────────────
import { ver } from '../lib/ver';

export type Pic = { src: string; w: number; h: number; alt: string; cap?: string; small?: string; narrow?: boolean; full?: boolean };

// pic('name', w, h, alt, caption, hasSmallPreview) for images in public/media/<folder>/
export const picsIn = (folder: string) => (name: string, w: number, h: number, alt: string, cap?: string, small = false): Pic => ({
  src: ver(`media/${folder}/${name}.webp`), w, h, alt, cap, small: small ? ver(`media/${folder}/${name}-s.webp`) : undefined,
});

export type CaseRow = {
  h: string;
  text: string[];
  quote?: string;
  // a list after the text: bullets, numbered steps, or short paragraphs with a bold start
  list?: { b?: string; t: string }[];
  listKind?: 'ul' | 'ol' | 'p';
  after?: string[]; // text after the list
  link?: { label: string; href: string };
  figs?: Pic[];
  // the section goes on: more text, then more pictures, in turns
  more?: { text?: string[]; list?: { b?: string; t: string }[]; listKind?: 'ul' | 'ol' | 'p'; figs?: Pic[] }[];
};

export type Screen = Pic & { tag: string; long?: boolean; sub?: string };

export type CaseStudy = {
  label: string;
  intro?: string; // the text under the title (otherwise the mission's card text)
  seo?: { title: string; description: string }; // page title and Google description
  screenRatio?: [number, number]; // size of the strip previews (desktop screens), default 1280 × 800
  facts: [string, string][];
  links: { label: string; href: string; solid?: boolean }[];
  hero: Pic[];
  heroNote?: string;
  stats: [string, string][];
  rows: CaseRow[];
  // the app, screen by screen
  screenShape: 'phone' | 'desktop';
  screensTitle?: string;
  filters: string[]; // filter buttons for the screen strip (besides "All"), matching each screen's tag
  screens: Screen[];
  screensHint?: string;
  landscape?: Pic[];
  boardsTitle: string;
  boards: (Pic & { tab: string })[];
  next: { t: string; d: string }[];
};
