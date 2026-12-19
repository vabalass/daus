/**
 * Build-time content reading (Keystatic Reader API, node fs; never import in
 * client scripts). Vocabulary: GLOSSARY.md.
 *
 * Content mistakes never fail the build; the item is left out and a warning
 * (Lithuanian, prefixed "[Turinys]") is printed in the build log instead:
 * - a Published Project without Title, Short label, Category or Cover photo, or
 *   whose Cover photo file is missing or unsupported: the Project is skipped;
 * - a missing or unsupported Site plan or gallery image: that image is skipped;
 * - a Project order entry naming a missing Project: the entry is skipped;
 * - a missing About page file: the page shows nothing; a missing or unsupported
 *   About photo: the photo is skipped.
 * Only missing Site settings still fail the build.
 */
import type { ImageMetadata } from 'astro';
import { createReader } from '@keystatic/core/reader';
import keystaticConfig, { categoryOptions } from '../../keystatic.config';

export type Lang = 'lt' | 'en';
/** A text in both languages; an unwritten translation is ''. */
export type Localized = Record<Lang, string>;
export type CategoryValue = (typeof categoryOptions)[number]['value'];

export interface Category {
  value: CategoryValue;
  label: Localized;
}

export interface GalleryImage {
  image: ImageMetadata;
  caption: Localized;
}

export interface Project {
  /** Address segment: /projektai/<slug>/. Fixed at creation. */
  slug: string;
  /** Position among Published Projects in Project order: "01", "02", ... */
  number: string;
  title: Localized;
  shortLabel: Localized;
  category: CategoryValue;
  location: Localized;
  years: string;
  architects: Localized;
  description: Localized;
  coverPhoto: ImageMetadata;
  /** Cover photo shown in colour in the Project list (otherwise greyscale until hover). */
  coverPhotoColour: boolean;
  sitePlan: ImageMetadata | null;
  gallery: GalleryImage[];
}

export interface SiteSettings {
  description: Localized;
  email: string;
  phone: string;
  address: string;
}

/** The About page ("Apie"). Text paragraphs are split on blank lines. */
export interface About {
  paragraphs: Record<Lang, string[]>;
  photo: ImageMetadata | null;
}

const categoryLabelsEn: Record<CategoryValue, string> = {
  gyvenamieji: 'Residential',
  visuomeniniai: 'Public',
  komerciniai: 'Commercial',
};

const ALL_CATEGORIES: Category[] = categoryOptions.map((o) => ({
  value: o.value,
  label: { lt: o.label, en: categoryLabelsEn[o.value] },
}));

// Keys are exactly the values Keystatic stores (publicPath + file name).
// Lower- and upper-case extensions: cameras save e.g. "IMG_0001.JPG".
const imageFiles = import.meta.glob<{ default: ImageMetadata }>(
  [
    '/src/assets/projects/**/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG,WEBP,AVIF,GIF,SVG}',
    '/src/assets/about/**/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG,WEBP,AVIF,GIF,SVG}',
  ],
);
const SUPPORTED_IMAGE = /\.(jpe?g|png|webp|avif|gif|svg)$/i;

const reader = createReader(process.cwd(), keystaticConfig);

/**
 * Content mistakes saved from the editor must not fail the build (the owner
 * cannot see build logs and every later deploy would fail too). The offending
 * item is left out and a warning is printed in the build log instead.
 */
function warn(message: string): void {
  console.warn(`[Turinys] ${message}`);
}

/** The image at `path`, or null (with a warning) when it cannot be used. */
async function loadImage(path: string, where: string): Promise<ImageMetadata | null> {
  if (!SUPPORTED_IMAGE.test(path)) {
    warn(
      `${where}: nepalaikomas paveikslėlio formatas (${path}). ` +
        'Įkelkite JPG, PNG, WebP, AVIF, GIF arba SVG failą.',
    );
    return null;
  }
  const load = imageFiles[path];
  if (!load) {
    warn(`${where}: paveikslėlio failas nerastas (${path})`);
    return null;
  }
  return (await load()).default;
}

const isCategory = (value: string): value is CategoryValue =>
  ALL_CATEGORIES.some((c) => c.value === value);

type ProjectEntry = NonNullable<Awaited<ReturnType<typeof reader.collections.projects.read>>>;

/** The Published Project, or null (with a warning) when it cannot be shown. */
async function toProject(slug: string, e: ProjectEntry): Promise<Omit<Project, 'number'> | null> {
  const where = `Projektas „${slug}“`;
  const skipped = 'nerodomas svetainėje';
  const missing = [
    !e.title.trim() && 'Pavadinimas (LT)',
    !e.short_label_lt.trim() && 'Trumpas užrašas (LT)',
    !isCategory(e.category) && 'Kategorija',
    !e.cover_photo && 'Pagrindinė nuotrauka',
  ].filter(Boolean);
  if (missing.length > 0 || !isCategory(e.category) || !e.cover_photo) {
    warn(`${where} paskelbtas, bet neužpildyta: ${missing.join(', ')}; ${skipped}.`);
    return null;
  }
  const coverPhoto = await loadImage(e.cover_photo, `${where}, pagrindinė nuotrauka`);
  if (!coverPhoto) {
    warn(`${where}: be pagrindinės nuotraukos ${skipped}.`);
    return null;
  }
  const sitePlan = e.site_plan ? await loadImage(e.site_plan, `${where}, situacijos schema`) : null;
  const gallery = await Promise.all(
    e.gallery.map(async (g, i) => {
      const at = `${where}, galerijos ${i + 1}-as paveikslėlis`;
      if (!g.image) {
        warn(`${at} tuščias; praleidžiamas.`);
        return null;
      }
      const image = await loadImage(g.image, at);
      return image && { image, caption: { lt: g.caption_lt, en: g.caption_en } };
    }),
  );
  return {
    slug,
    title: { lt: e.title, en: e.title_en },
    shortLabel: { lt: e.short_label_lt, en: e.short_label_en },
    category: e.category,
    location: { lt: e.location_lt, en: e.location_en },
    years: e.years,
    architects: { lt: e.architects_lt, en: e.architects_en },
    description: { lt: e.description_lt, en: e.description_en },
    coverPhoto,
    coverPhotoColour: e.cover_photo_colour,
    sitePlan,
    gallery: gallery.filter((g): g is GalleryImage => g !== null),
  };
}

async function loadProjects(): Promise<Project[]> {
  const entries = await reader.collections.projects.all();
  const bySlug = new Map(entries.map(({ slug, entry }) => [slug, entry]));

  const order = (await reader.singletons.projectOrder.read())?.projects ?? [];
  const listed: string[] = [];
  for (const slug of order) {
    if (!slug) continue;
    if (!bySlug.has(slug)) {
      warn(
        `„Projektų tvarka“ nurodo projektą „${slug}“, kurio nėra (ištrintas arba pakeistas ` +
          'puslapio adresas); šis įrašas praleidžiamas. Pataisykite projektų tvarką.',
      );
      continue;
    }
    if (!listed.includes(slug)) listed.push(slug);
  }
  const unlisted = [...bySlug.keys()].filter((s) => !listed.includes(s)).sort();

  const published = [...listed, ...unlisted].filter((slug) => bySlug.get(slug)!.published);
  const projects = await Promise.all(published.map((slug) => toProject(slug, bySlug.get(slug)!)));
  // Numbers are given after skipping, so the list stays 01, 02, 03, ...
  return projects
    .filter((p) => p !== null)
    .map((p, i) => ({ ...p, number: String(i + 1).padStart(2, '0') }));
}

async function loadSiteSettings(): Promise<SiteSettings> {
  const s = await reader.singletons.siteSettings.read();
  if (!s) throw new Error('Turinio klaida: nėra „Svetainės nustatymų“ (src/content/site-settings.yaml)');
  return {
    description: { lt: s.description_lt, en: s.description_en },
    email: s.email,
    phone: s.phone,
    address: s.address,
  };
}

const toParagraphs = (text: string): string[] =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

async function loadAbout(): Promise<About> {
  const a = await reader.singletons.about.read();
  if (!a) {
    warn('Nėra puslapio „Apie“ turinio (src/content/about.yaml); puslapis rodomas tuščias.');
    return { paragraphs: { lt: [], en: [] }, photo: null };
  }
  return {
    paragraphs: { lt: toParagraphs(a.text_lt), en: toParagraphs(a.text_en) },
    photo: a.photo ? await loadImage(a.photo, 'Puslapis „Apie“, nuotrauka') : null,
  };
}

type Content = { projects: Project[]; settings: SiteSettings; about: About };

async function loadContent(): Promise<Content> {
  const [projects, settings, about] = await Promise.all([loadProjects(), loadSiteSettings(), loadAbout()]);
  return { projects, settings, about };
}

// A build loads content once and shares it between pages. `npm run dev` reads
// it afresh on every call so edits saved in the local editor show on reload.
// A failed load is not kept, so the next call tries again.
let cached: Promise<Content> | undefined;
function load(): Promise<Content> {
  if (import.meta.env.DEV) return loadContent();
  if (!cached) {
    cached = loadContent();
    cached.catch(() => {
      cached = undefined;
    });
  }
  return cached;
}

/**
 * Published Projects in Project order, numbered from "01". Published Projects
 * missing from Project order follow the listed ones (by slug); unpublished
 * Projects are left out entirely.
 */
export async function getProjects(): Promise<Project[]> {
  return (await load()).projects;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return (await load()).settings;
}

export async function getAbout(): Promise<About> {
  return (await load()).about;
}

/** Categories, in menu order, that have at least one Published Project. */
export async function getCategories(): Promise<Category[]> {
  const { projects } = await load();
  return ALL_CATEGORIES.filter((c) => projects.some((p) => p.category === c.value));
}
