import type { StaticImageData } from "next/image";
import { recentNews, type recentNewsTypes as NewsEntry } from "./RecentNews";
import { NEWS_PATH, SITE_URL, createNewsSlug, getNewsHref, getNewsSlug } from "./newsPaths";
import schoolLogo from "@/public/images/logo.jpg";

export { NEWS_PATH, SITE_URL, createNewsSlug, getNewsHref, getNewsSlug };
export type { NewsEntry };

/* ------------------------------------------------------------------ */
/* Lookup                                                              */
/* ------------------------------------------------------------------ */

export const getAllNewsSlugs = () => recentNews.map(getNewsSlug);

/**
 * Resolves the canonical slug first, then the URL shapes older links used
 * (e.g. the homepage built `/recent-news/Title-With-Original-Case:-And-Punctuation`).
 */
export function getNewsBySlug(slug: string): NewsEntry | undefined {
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    /* keep raw */
  }
  const candidates = [slug.toLowerCase(), createNewsSlug(decoded), createNewsSlug(decoded.replaceAll("-", " "))];
  return (
    recentNews.find((n) => candidates.includes(getNewsSlug(n))) ??
    recentNews.find((n) => n.title.toLowerCase() === decoded.replaceAll("-", " ").toLowerCase())
  );
}

/* ------------------------------------------------------------------ */
/* Dates                                                               */
/* ------------------------------------------------------------------ */

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

export type NewsDate = { year: number; month: number; day?: number; label: string; iso?: string };

/** Accepts "October 15, 2026", "April 02, 2025", "March 2026" and "October, 2025". */
export function parseNewsDate(raw: string): NewsDate {
  const match = raw.trim().match(/^([a-z]+)\.?,?\s*(\d{1,2})?,?\s*(\d{4})$/i);
  const month = match ? MONTHS.indexOf(match[1].toLowerCase()) : -1;
  if (!match || month < 0) return { year: 0, month: 0, label: raw.trim() };

  const year = Number(match[3]);
  const day = match[2] ? Number(match[2]) : undefined;
  const monthName = MONTHS[month].charAt(0).toUpperCase() + MONTHS[month].slice(1);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    year,
    month: month + 1,
    day,
    label: day ? `${monthName} ${day}, ${year}` : `${monthName} ${year}`,
    iso: day ? `${year}-${pad(month + 1)}-${pad(day)}` : `${year}-${pad(month + 1)}`,
  };
}

/* ------------------------------------------------------------------ */
/* Content helpers                                                     */
/* ------------------------------------------------------------------ */

const stripHtml = (value: string) => value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export const getParagraphs = (item: NewsEntry) => item.description.map((p) => p.trim()).filter(Boolean);

export function getExcerpt(item: NewsEntry, words = 30) {
  const text = stripHtml(getParagraphs(item)[0] ?? "");
  const parts = text.split(" ");
  return parts.length > words ? `${parts.slice(0, words).join(" ")}…` : text;
}

export function getReadingMinutes(item: NewsEntry) {
  const count = stripHtml(item.description.join(" ")).split(" ").length;
  return Math.max(1, Math.round(count / 200));
}

/** The site logo is used as a stand-in picture for announcements without photos. */
export const isPlaceholderPicture = (picture?: StaticImageData) => !picture || picture.src === schoolLogo.src;

export const getPhotos = (item: NewsEntry) => item.pictures.filter((p) => !isPlaceholderPicture(p));

export type NewsCategory = "Students" | "Department";
export const getCategory = (item: NewsEntry): NewsCategory => (item.tag === "student" ? "Students" : "Department");

/* ------------------------------------------------------------------ */
/* View model for lists (serialisable → OK to pass to client comps)    */
/* ------------------------------------------------------------------ */

export type NewsCardData = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  date: NewsDate;
  category: NewsCategory;
  image?: StaticImageData;
  photoCount: number;
  readingMinutes: number;
};

export const toNewsCard = (item: NewsEntry): NewsCardData => {
  const photos = getPhotos(item);
  return {
    slug: getNewsSlug(item),
    href: getNewsHref(item),
    title: item.title.trim(),
    excerpt: getExcerpt(item),
    date: parseNewsDate(item.date),
    category: getCategory(item),
    image: photos[0],
    photoCount: photos.length,
    readingMinutes: getReadingMinutes(item),
  };
};

/** Data order is the editorial order (newest first). */
export const getNewsCards = (limit?: number) => recentNews.slice(0, limit).map(toNewsCard);

export function getAdjacentNews(item: NewsEntry) {
  const i = recentNews.indexOf(item);
  return { newer: i > 0 ? recentNews[i - 1] : undefined, older: recentNews[i + 1] };
}

/** Same-category stories closest in time. */
export function getRelatedNews(item: NewsEntry, count = 3) {
  const i = recentNews.indexOf(item);
  const category = getCategory(item);
  return recentNews
    .map((n, j) => ({ n, distance: Math.abs(j - i) }))
    .filter(({ n }) => n !== item && getCategory(n) === category)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, count)
    .map(({ n }) => n);
}

export { recentNews };
