// ─────────────────────────────────────────────────────────────
//  Shared shape of a research page (Project AEGIS, later Project Odyssey).
//  A research page tells one experiment as a story, then keeps the deeper material
//  (engineering, science, maths, code) in sections the reader can open.
//  Pictures live in public/media/<folder>/. Charts and equations can have a day and a night file.
// ─────────────────────────────────────────────────────────────
import { ver } from '../lib/ver';

// One picture. `night` is the file shown in the night theme (when it differs). `small` is a preview.
export type Media = { src: string; night?: string; small?: string; w: number; h: number; alt: string; cap?: string; tag?: string; sub?: string };

// m('name.webp', w, h, alt, cap) for a file in public/media/<folder>/.
// m('chart-*.svg', …, { themed: true }) uses chart-*-light.svg by day and chart-*-dark.svg at night.
export const mediaIn = (folder: string) => (name: string, w: number, h: number, alt: string, cap?: string, o: { themed?: boolean; small?: boolean } = {}): Media => {
  const at = (f: string) => ver(`media/${folder}/${f}`);
  if (o.themed) {
    const stem = name.replace(/\.svg$/, '');
    return { src: at(`${stem}-light.svg`), night: at(`${stem}-dark.svg`), w, h, alt, cap };
  }
  return { src: at(name), small: o.small ? at(name.replace(/\.webp$/, '-s.webp')) : undefined, w, h, alt, cap };
};

export type Block =
  | { t: 'p'; text: string }
  | { t: 'quote'; text: string } // the question a chapter starts from
  | { t: 'h'; text: string } // a sub-heading inside a chapter
  | { t: 'fig'; items: Media[]; seq?: boolean } // one or more pictures; seq draws them as numbered steps
  | { t: 'note'; text: string } // a small honest caveat, set apart from the text
  | { t: 'table'; head: string[]; rows: string[][]; cap?: string }
  | { t: 'eq'; id: string; q: string; eq: Media; defs: string; text: string[]; src: string }
  | { t: 'code'; n: string; q: string; file: string; where: string; lang: 'python' | 'csharp'; code: string; text: string }
  | { t: 'video'; id: string; src: string; poster: string; captions: string; w: number; h: number; cap: string; alt: string; meta: string }
  | { t: 'ref'; k: string; v: string } // a small mono line: where this lives in the project
  | { t: 'links'; items: { label: string; href: string }[] };

export type Chapter = { id?: string; kicker: string; h: string; blocks: Block[] };
export type Deep = { id: string; kicker: string; title: string; summary: string; chapters: Chapter[] };

export type Research = {
  label: string; // above the title on the mission page
  question: string; // the big question under the title
  seo: { title: string; description: string };
  lede: string[]; // the first-person opening under the title
  facts: [string, string][];
  links: { label: string; href: string; solid?: boolean }[];
  hero: Media;
  film?: Extract<Block, { t: 'video' }>; // when set, the page opens with this video instead of the hero picture
  // a separate live page that goes with this research (opens in a new tab), shown as a card after the numbers
  companion?: { kicker: string; title: string; text: string; points: string[]; href: string; label: string; img: Media };
  meta: string[]; // small chips under the hero
  stats: [string, string][];
  chapters: Chapter[];
  deepTitle: string;
  deep: Deep[];
  screensTitle: string;
  filters: string[];
  screens: (Media & { tag: string })[];
  wireTitle: string;
  wireNote: string;
  wireframes: (Media & { tab: string })[];
  next: { t: string; d: string }[];
  credits: { h: string; text: string[]; links?: { label: string; href: string }[] }[];
};
