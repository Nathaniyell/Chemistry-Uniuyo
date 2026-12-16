import fetchedPublications from "./fetchedPublications.json";
import staffData from "./lecturersData";
import { getDisplayName, getLecturerBySlug, getLecturerHref, getPublications, type Lecturer } from "./lecturers";
import { RESEARCH_PATH, THESES_PATH } from "./researchPaths";
import { slugify } from "./staffPaths";
import { theses, type ResearchField, type Supervisor, type ThesisRecord } from "./thesesData";

/**
 * Everything the research pages show:
 *   - theses come from `thesesData`
 *   - staff papers come from each person's `publications` in `lecturersData`, plus those found
 *     through their ORCID iD by scripts/update-publications.mjs (`fetchedPublications.json`)
 */

/* ------------------------------------------------------------------ */
/* Theses                                                              */
/* ------------------------------------------------------------------ */

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return day ? `${MONTHS[month - 1]} ${day}, ${year}` : `${MONTHS[month - 1]} ${year}`;
}

export type PersonLink = { name: string; href?: string };

const staffLink = (lecturer: Lecturer): PersonLink => ({
  name: `${lecturer.title === "Professor" ? "Prof." : lecturer.title} ${getDisplayName(lecturer)}`,
  href: getLecturerHref(lecturer),
});

function resolveSupervisor(supervisor: Supervisor): PersonLink {
  if ("name" in supervisor) return supervisor;
  const lecturer = getLecturerBySlug(supervisor.staff);
  // Stops the build, so a mistyped name can't reach the site as a broken link.
  if (!lecturer) throw new Error(`thesesData: no staff profile for supervisor "${supervisor.staff}"`);
  return staffLink(lecturer);
}

/** Plain data, safe to pass to client components. */
export type Thesis = {
  slug: string;
  href: string;
  title: string;
  author: string;
  degree: ThesisRecord["degree"];
  kind: string;
  field: ResearchField;
  date: string;
  dateLabel: string;
  dateType: ThesisRecord["dateType"];
  year: string;
  supervisors: PersonLink[];
  abstract?: string;
  newsTitle?: string;
};

// One person can hold both an MSc and a PhD here, so the degree is part of the address.
const getThesisSlug = (t: ThesisRecord) => slugify(`${t.author} ${t.degree}`);

const allTheses: Thesis[] = theses
  .map((t) => {
    const slug = getThesisSlug(t);
    return {
      slug,
      href: `${THESES_PATH}/${slug}`,
      title: t.title,
      author: t.author,
      degree: t.degree,
      kind: t.degree === "PhD" ? "PhD thesis" : "MSc dissertation",
      field: t.field,
      date: t.date,
      dateLabel: formatDate(t.date),
      dateType: t.dateType,
      year: t.date.slice(0, 4),
      supervisors: t.supervisors.map(resolveSupervisor),
      abstract: t.abstract,
      newsTitle: t.newsTitle,
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

/** Newest first. */
export const getTheses = () => allTheses;

export const getThesisBySlug = (slug: string) => allTheses.find((t) => t.slug === slug);

export const getThesesSupervisedBy = (lecturer: Lecturer) => {
  const href = getLecturerHref(lecturer);
  return allTheses.filter((t) => t.supervisors.some((s) => s.href === href));
};

export const getRelatedTheses = (thesis: Thesis, count = 3) =>
  allTheses.filter((t) => t !== thesis && t.field === thesis.field).slice(0, count);

/** APA style. The surname is the last word of the author's name. */
export function getThesisCitation(thesis: Thesis) {
  const names = thesis.author.split(" ");
  const surname = names[names.length - 1];
  const initials = names.slice(0, -1).map((n) => `${n[0]}.`).join(" ");
  return {
    before: `${surname}, ${initials} (${thesis.year}). `,
    title: thesis.title,
    after: ` [${thesis.kind}, University of Uyo].`,
  };
}

/* ------------------------------------------------------------------ */
/* Staff publications                                                  */
/* ------------------------------------------------------------------ */

export type StaffPublication = {
  id: string;
  authors: string;
  year: string;
  title: string;
  /** Journal, volume and pages. */
  source: string;
  url?: string;
  /** Members of staff whose profile lists this paper. */
  staff: PersonLink[];
};

function getUrl(citation: string) {
  const doi = citation.match(/10\.\d{4,}\/[^\s,;]+/)?.[0].replace(/[.)]+$/, "");
  if (doi) return `https://doi.org/${doi}`;
  // Other links are only useful when they open the article; many just point at a journal's homepage.
  return citation.match(/https?:\/\/\S*\/(?:article|view)\/\S+/)?.[0].replace(/[.)]+$/, "");
}

/** Removes links and the trailing "(Country)" note, which are noise once the paper has its own link. */
const tidySource = (source: string) =>
  source
    .replace(/\(?\b(?:available at:?\s*)?(?:doi:?\s*)?(?:https?:\/\/|www\.)\S+/gi, "")
    .replace(/\bdoi:?\s*\S*10\.\d{4,}\/\S+/gi, "")
    .replace(/\bdoi:?\s*$/i, "")
    .replace(/[\s.,]*\((?:[A-Z][A-Za-z0-9 ,-]+)\)[\s.]*$/, "")
    .replace(/\s+/g, " ")
    .replace(/[\s.,;:]+$/, "")
    .trim();

/** A full stop that ends a sentence, not one in an abbreviation such as "Linn." or "P. Beauv.". */
const SENTENCE_END = /(?<!\b[A-Za-z]|\bLinn|\bSoil|\bLoes|\bSchum)[.?]\s+(?=[A-Z0-9])/;

/** "…in wastewater, Journal of Materials, 14(1): 82-96", where only a comma precedes the journal. */
const COMMA_BEFORE_JOURNAL = /,\s+(?=(?:[A-Z][a-z]+ ){0,3}(?:Journal|Elixir|Archives)\b)/;

/**
 * Splits a citation into its parts. Two styles are in use:
 *   "Authors (2023). Title. Journal, 1(2): 3-4."   and   "Authors. Title. Journal. 2023, 1, 3-4."
 * Anything else is shown whole, so no citation is ever lost.
 */
function parseCitation(raw: string): Omit<StaffPublication, "id" | "staff"> {
  const citation = raw.replace(/\s+/g, " ").trim();
  const url = getUrl(citation);

  const match = citation.match(/^(.+?)[\s,.]*\((\d{4})\)[\s.,:]*(.+)$/);
  if (match) {
    const [, names, year, rest] = match;
    const authors = names.replace(/\b([A-Z])$/, "$1.");
    const end = SENTENCE_END.exec(rest) ?? COMMA_BEFORE_JOURNAL.exec(rest);
    return {
      authors,
      year,
      title: (end ? rest.slice(0, end.index) : rest).replace(/[\s.,]+$/, ""),
      source: end ? tidySource(rest.slice(end.index + 1)) : "",
      url,
    };
  }

  const parts = citation.split(SENTENCE_END);
  const yearAt = parts.findIndex((part) => /^\d{4},/.test(part));
  if (yearAt >= 3) {
    return {
      authors: parts[0],
      year: parts[yearAt].slice(0, 4),
      title: parts.slice(1, yearAt - 1).join(". "),
      source: tidySource(`${parts[yearAt - 1]}, ${parts.slice(yearAt).join(". ").replace(/^\d{4},\s*/, "")}`),
      url,
    };
  }

  return { authors: "", year: citation.match(/\b(?:19|20)\d{2}\b/)?.[0] ?? "", title: citation, source: "", url };
}

const wordCache = new Map<string, Set<string>>();

function titleWords(title: string) {
  let words = wordCache.get(title);
  if (!words) wordCache.set(title, (words = new Set(title.toLowerCase().match(/[a-z0-9]+/g) ?? [])));
  return words;
}

/**
 * "94-96" from "World Journal, 14 (1b): 94 – 96", or the article number from "Journal, 280: 114031".
 * Pages starting at 1 are ignored: they are usually temporary, from before the issue was printed.
 */
function getPages(source: string) {
  const range = source.match(/(\d+)\s*[-–]\s*(\d+)\s*$/);
  if (range) return Number(range[1]) === 1 ? undefined : `${Number(range[1])}-${Number(range[2])}`;
  return source.match(/\b\d{5,}$/)?.[0];
}

/**
 * The same paper can come from several co-authors and from OpenAlex, often spelled slightly
 * differently. Different papers can also have nearly the same title ("…in water samples" and
 * "…in fish samples"), so page numbers decide when the titles are close but not identical.
 */
function isSamePaper(a: StaffPublication, b: StaffPublication) {
  const yearGap = Math.abs(Number(a.year) - Number(b.year));
  if (yearGap > 2) return false;

  const wordsA = titleWords(a.title);
  const wordsB = titleWords(b.title);
  const shared = Array.from(wordsA).filter((w) => wordsB.has(w)).length;
  const similarity = shared / (wordsA.size + wordsB.size - shared);

  if (similarity < 0.6) return false;
  const pagesA = getPages(a.source);
  const pagesB = getPages(b.source);
  if (pagesA && pagesB) return pagesA === pagesB || (similarity >= 0.9 && yearGap <= 1);
  return similarity >= (yearGap === 0 ? 0.7 : 0.9);
}

function collectPublications(): StaffPublication[] {
  const papers: StaffPublication[] = [];

  const add = (paper: StaffPublication) => {
    const existing = papers.find((p) => isSamePaper(p, paper));
    if (!existing) {
      papers.push(paper);
      return;
    }
    existing.url ??= paper.url;
    existing.authors ||= paper.authors;
    existing.source ||= paper.source;
    paper.staff.forEach((person) => {
      if (!existing.staff.some((s) => s.href === person.href)) existing.staff.push(person);
    });
  };

  // Fetched papers go first because their details are the publisher's own.
  for (const { staff, ...paper } of fetchedPublications as (Omit<StaffPublication, "staff"> & { staff: string[] })[]) {
    const people = staff.map(getLecturerBySlug).filter((l): l is Lecturer => l !== undefined);
    if (people.length > 0) add({ ...paper, staff: people.map(staffLink) });
  }
  for (const lecturer of staffData) {
    getPublications(lecturer).forEach((raw, i) =>
      add({ id: `${slugify(lecturer.fullName)}-${i}`, ...parseCitation(raw), staff: [staffLink(lecturer)] })
    );
  }
  return papers.sort((a, b) => b.year.localeCompare(a.year));
}

const allPublications = collectPublications();

/** Newest first, with papers listed by several members of staff merged into one. */
export const getStaffPublications = () => allPublications;

export const getPublicationsBy = (lecturer: Lecturer) => {
  const href = getLecturerHref(lecturer);
  return allPublications.filter((p) => p.staff.some((s) => s.href === href));
};

/** The research page, already filtered to one person. */
export const getPublicationsHref = (lecturer: Lecturer) =>
  `${RESEARCH_PATH}?${new URLSearchParams({ staff: staffLink(lecturer).name })}`;
