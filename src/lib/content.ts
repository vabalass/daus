/**
 * Build-time content reading (Keystatic Reader API, node fs; never import in
 * client scripts). Vocabulary: GLOSSARY.md.
 *
 * All content is loaded and checked once per build. Any page that renders the
 * header or footer therefore fails the build when content is invalid:
 * a Published Project without Title, Short label, Category or Cover photo, an
 * image path with no file, or a Project order entry naming a missing Project.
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
  sitePlan: ImageMetadata | null;
  gallery: GalleryImage[];
}

export interface SiteSettings {
  description: Localized;
  email: string;
  phone: string;
  address: string;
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
const imageFiles = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/projects/**/*.{jpg,jpeg,png,webp,avif,gif,svg}',
);

const reader = createReader(process.cwd(), keystaticConfig);

class ContentError extends Error {
  constructor(message: string) {
    super(`Turinio klaida: ${message}`);
    this.name = 'ContentError';
  }
}

async function loadImage(path: string, where: string): Promise<ImageMetadata> {
  const load = imageFiles[path];
  if (!load) throw new ContentError(`${where}: paveikslėlio failas nerastas (${path})`);
  return (await load()).default;
}

const isCategory = (value: string): value is CategoryValue =>
  ALL_CATEGORIES.some((c) => c.value === value);

type ProjectEntry = NonNullable<Awaited<ReturnType<typeof reader.collections.projects.read>>>;

async function toProject(slug: string, e: ProjectEntry, number: string): Promise<Project> {
  const where = `projektas „${slug}“`;
  const missing = [
    !e.title.trim() && 'Pavadinimas (LT)',
    !e.short_label_lt.trim() && 'Trumpas užrašas (LT)',
    !isCategory(e.category) && 'Kategorija',
    !e.cover_photo && 'Pagrindinė nuotrauka',
  ].filter(Boolean);
  if (missing.length > 0 || !isCategory(e.category) || !e.cover_photo) {
    throw new ContentError(`${where} paskelbtas, bet neužpildyta: ${missing.join(', ')}`);
  }
  return {
    slug,
    number,
    title: { lt: e.title, en: e.title_en },
    shortLabel: { lt: e.short_label_lt, en: e.short_label_en },
    category: e.category,
    location: { lt: e.location_lt, en: e.location_en },
    years: e.years,
    architects: { lt: e.architects_lt, en: e.architects_en },
    description: { lt: e.description_lt, en: e.description_en },
    coverPhoto: await loadImage(e.cover_photo, where),
    sitePlan: e.site_plan ? await loadImage(e.site_plan, where) : null,
    gallery: await Promise.all(
      e.gallery.map(async (g, i) => {
        if (!g.image) throw new ContentError(`${where}: galerijos ${i + 1}-as paveikslėlis tuščias`);
        return {
          image: await loadImage(g.image, where),
          caption: { lt: g.caption_lt, en: g.caption_en },
        };
      }),
    ),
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
      throw new ContentError(
        `„Projektų tvarka“ nurodo projektą „${slug}“, kurio nėra. ` +
          'Ar buvo pakeistas projekto puslapio adresas? Pataisykite projektų tvarką.',
      );
    }
    if (!listed.includes(slug)) listed.push(slug);
  }
  const unlisted = [...bySlug.keys()].filter((s) => !listed.includes(s)).sort();

  const published = [...listed, ...unlisted].filter((slug) => bySlug.get(slug)!.published);
  return Promise.all(
    published.map((slug, i) => toProject(slug, bySlug.get(slug)!, String(i + 1).padStart(2, '0'))),
  );
}

async function loadSiteSettings(): Promise<SiteSettings> {
  const s = await reader.singletons.siteSettings.read();
  if (!s) throw new ContentError('nėra „Svetainės nustatymų“ (src/content/site-settings.yaml)');
  return {
    description: { lt: s.description_lt, en: s.description_en },
    email: s.email,
    phone: s.phone,
    address: s.address,
  };
}

// Loaded once per build and shared by every page.
let content: Promise<{ projects: Project[]; settings: SiteSettings }> | undefined;
function load() {
  content ??= Promise.all([loadProjects(), loadSiteSettings()]).then(([projects, settings]) => ({
    projects,
    settings,
  }));
  return content;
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

/** Categories, in menu order, that have at least one Published Project. */
export async function getCategories(): Promise<Category[]> {
  const { projects } = await load();
  return ALL_CATEGORIES.filter((c) => projects.some((p) => p.category === c.value));
}
