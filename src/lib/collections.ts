import { useCollection } from "@andishi/runtime/react";
import type { CollectionEntry } from "@andishi/runtime";
import { site } from "@/config/site";
import {
  faqs as starterFaqs,
  packages as starterPackages,
  projects as starterProjects,
  services as starterServices,
} from "@/content";
import { img } from "@/lib/images";

/**
 * Services, projects, packages and FAQs come from Andishi collections (Andishi Studio → Content →
 * Collections). Field names are listed in README.md. The lists in src/content are
 * only a fallback: shown while Andishi loads, if it can't be reached, or while a
 * collection has no published entries yet.
 */

export type ServiceItem = {
  slug: string;
  name: string;
  image: string | null;
  alt: string;
  body: string;
  points: string[];
};

export type ProjectItem = {
  id: string;
  name: string;
  meta: string;
  image: string;
  alt: string;
};

export type PackageItem = {
  id: string;
  name: string;
  image: string;
  description: string;
  items: string[];
  featured: boolean;
  badge: string;
  service: string;
};

export type FaqItem = { id: string; question: string; answer: string };

type Data = Record<string, unknown>;

function text(d: Data, ...keys: string[]): string {
  for (const k of keys) {
    const v = d[k];
    if (typeof v === "string" && v.trim()) return v.trim();
    if (typeof v === "number") return String(v);
  }
  return "";
}

/** An image field: a URL, or { src, alt } / { url, alt } from the media library */
function image(
  d: Data,
  ...keys: string[]
): { src: string; alt: string } | null {
  for (const k of keys) {
    const v = d[k];
    if (typeof v === "string" && v.trim()) return { src: v.trim(), alt: "" };
    if (v && typeof v === "object") {
      const o = v as Data;
      const src = text(o, "src", "url");
      if (src) return { src, alt: text(o, "alt") };
    }
  }
  return null;
}

/** A list field: an array, or text with one item per line */
function lines(d: Data, ...keys: string[]): string[] {
  for (const k of keys) {
    const v = d[k];
    if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
    if (typeof v === "string" && v.trim())
      return v
        .split(/\r?\n/)
        .map((x) => x.replace(/^[-•*]\s*/, "").trim())
        .filter(Boolean);
  }
  return [];
}

/** A yes/no field: true, "yes", "true" or 1 */
function flag(d: Data, ...keys: string[]): boolean {
  for (const k of keys) {
    const v = d[k];
    if (typeof v === "boolean") return v;
    if (typeof v === "number") return v !== 0;
    if (typeof v === "string" && v.trim())
      return /^(yes|true|1|y)$/i.test(v.trim());
  }
  return false;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Entries in the order the team sets with an "order" field, then as Andishi returns them */
function ordered(entries: CollectionEntry[]) {
  return entries
    .map((e, i) => ({
      e,
      i,
      n: Number(text(e.data, "order", "position", "sort")),
    }))
    .sort(
      (a, b) =>
        (Number.isFinite(a.n) ? a.n : Infinity) -
          (Number.isFinite(b.n) ? b.n : Infinity) || a.i - b.i,
    )
    .map((x) => x.e);
}

const fallbackServices: ServiceItem[] = starterServices.map((s) => ({
  slug: s.slug,
  name: s.name,
  image: s.photo ? img(s.photo) : null,
  alt: s.alt,
  body: s.body,
  points: s.points,
}));

const fallbackProjects: ProjectItem[] = starterProjects.map((p, i) => ({
  id: `starter-${i}`,
  name: p.name,
  meta: p.meta,
  image: img(p.photo, 800),
  alt: p.alt,
}));

export function useServices(): ServiceItem[] {
  const { entries } = useCollection(site.andishi.collections.services);
  const items = ordered(entries)
    .map((e): ServiceItem | null => {
      const d = e.data;
      const name = text(d, "name", "title");
      if (!name) return null;
      const photo = image(d, "photo", "image");
      return {
        slug: text(d, "slug") || slugify(name),
        name,
        image: photo?.src ?? null,
        alt: text(d, "photo_alt", "alt") || photo?.alt || name,
        body: text(d, "description", "body", "summary"),
        points: lines(d, "points", "includes", "features"),
      };
    })
    .filter((s): s is ServiceItem => s !== null);
  return items.length ? items : fallbackServices;
}

export function useProjects(): ProjectItem[] {
  const { entries } = useCollection(site.andishi.collections.projects);
  const items = ordered(entries)
    .map((e): ProjectItem | null => {
      const d = e.data;
      const name = text(d, "name", "title");
      const photo = image(d, "photo", "image");
      if (!name || !photo) return null;
      return {
        id: e.id || name,
        name,
        meta: text(d, "details", "description", "meta", "location"),
        image: photo.src,
        alt: text(d, "photo_alt", "alt") || photo.alt || name,
      };
    })
    .filter((p): p is ProjectItem => p !== null);
  return items.length ? items : fallbackProjects;
}

const fallbackPackages: PackageItem[] = starterPackages.map((p, i) => ({
  id: `starter-${i}`,
  name: p.name,
  image: img(p.photo, 800),
  description: p.for,
  items: p.items,
  featured: !!p.featured,
  badge: p.featured ? "Most flexible" : "",
  service: p.service,
}));

const fallbackFaqs: FaqItem[] = starterFaqs.map(([question, answer], i) => ({
  id: `starter-${i}`,
  question,
  answer,
}));

export function usePackages(): PackageItem[] {
  const { entries } = useCollection(site.andishi.collections.packages);
  const items = ordered(entries)
    .map((e): PackageItem | null => {
      const d = e.data;
      const name = text(d, "name", "title");
      if (!name) return null;
      const featured = flag(d, "featured", "highlight");
      return {
        id: e.id || name,
        name,
        image: image(d, "photo", "image")?.src ?? img("panel-sky", 800),
        description: text(d, "description", "for", "summary"),
        items: lines(d, "includes", "items", "points"),
        featured,
        badge: text(d, "badge", "label") || (featured ? "Most flexible" : ""),
        service: text(d, "service"),
      };
    })
    .filter((p): p is PackageItem => p !== null);
  return items.length ? items : fallbackPackages;
}

export function useFaqs(): FaqItem[] {
  const { entries } = useCollection(site.andishi.collections.faqs);
  const items = ordered(entries)
    .map((e): FaqItem | null => {
      const d = e.data;
      const question = text(d, "question", "title", "name");
      const answer = text(d, "answer", "body", "description");
      return question && answer
        ? { id: e.id || question, question, answer }
        : null;
    })
    .filter((f): f is FaqItem => f !== null);
  return items.length ? items : fallbackFaqs;
}
