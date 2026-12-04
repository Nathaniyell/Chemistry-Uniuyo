// Data-free URL helpers for news: safe to import from client components.

export const NEWS_PATH = "/recent-news";
export const SITE_URL = "https://chemistry.uniuyo.edu.ng";

/**
 * Must stay identical to the algorithm the site has always used:
 * changing it changes every published news URL.
 */
export const createNewsSlug = (title: string): string =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();

export const getNewsSlug = (item: { title: string; slug?: string }) => item.slug ?? createNewsSlug(item.title);

export const getNewsHref = (item: { title: string; slug?: string }) => `${NEWS_PATH}/${getNewsSlug(item)}`;
