import type { StaticImageData } from "next/image";
import staffData, { type Lecturer } from "./lecturersData";
import { RANK_GROUPS, type RankKey } from "./staffRanks";
import { TEACHING_STAFF_PATH, getLecturerHref, slugify } from "./staffPaths";

export { TEACHING_STAFF_PATH, getLecturerHref, type RankKey };

/**
 * Single source of truth for everything derived from `lecturersData`.
 * Pages and components should never build slugs or pick "the rank" themselves:
 * doing that in several places is what caused profiles to 404/crash before.
 */

export const getLecturerSlug = (lecturer: Pick<Lecturer, "fullName">) => slugify(lecturer.fullName);

/** Tolerates old URL shapes (mixed case, `%20`, spaces) so existing links keep working. */
export function getLecturerBySlug(slug: string): Lecturer | undefined {
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    /* malformed escape: fall through with the raw slug */
  }
  const wanted = slugify(decoded);
  return staffData.find((lecturer) => getLecturerSlug(lecturer) === wanted);
}

export const getAllLecturerSlugs = () => staffData.map(getLecturerSlug);

/* ------------------------------------------------------------------ */
/* Display helpers                                                     */
/* ------------------------------------------------------------------ */

export const toTitleCase = (value: string) =>
  value
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

export const getDisplayName = (lecturer: Lecturer) => toTitleCase(lecturer.fullName);

export const getEmails = (lecturer: Lecturer) =>
  (Array.isArray(lecturer.email) ? lecturer.email : [lecturer.email]).map((e) => e.trim()).filter(Boolean);

export const getImages = (lecturer: Lecturer): StaticImageData[] =>
  (Array.isArray(lecturer.image) ? lecturer.image : [lecturer.image]).filter(Boolean);

/** Thumbnail for cards: first image. */
export const getCardImage = (lecturer: Lecturer) => getImages(lecturer)[0];

/** Portrait for the profile page: the second image when one exists (historically the formal portrait). */
export const getProfileImage = (lecturer: Lecturer) => {
  const images = getImages(lecturer);
  return images[1] ?? images[0];
};

/* ------------------------------------------------------------------ */
/* Rank & roles                                                        */
/* ------------------------------------------------------------------ */

const EDUCATION_PATTERN =
  /^(ph\.?\s?d|m\.?\s?sc|b\.?\s?sc|m\.?\s?phil|m\.?\s?eng|b\.?\s?eng|m\.?\s?ed|b\.?\s?ed|pgd|hnd|ond|nce|diploma|bachelor|master|doctor)/i;

export const isEducation = (title: string) => EDUCATION_PATTERN.test(title.trim());

/** Experience entries with empty placeholder rows removed. */
export const getExperience = (lecturer: Lecturer) =>
  lecturer.experience.filter((e) => e.title.trim().length > 0);

/** The academic rank as a short label, e.g. "Professor of Inorganic Chemistry". */
export function getRank(lecturer: Lecturer): { key: RankKey; label?: string } {
  for (const { title } of getExperience(lecturer)) {
    const group = RANK_GROUPS.find((g) => g.pattern.test(title.trim()));
    if (group) return { key: group.key, label: title.split(",")[0].trim() };
  }
  // No rank recorded yet: infer from the honorific.
  return { key: /^prof/i.test(lecturer.title) ? "professor" : "lecturer" };
}

/** Headline leadership roles (HOD, Dean, Director…), set explicitly in the data. */
export const getPositions = (lecturer: Lecturer) => (lecturer.positions ?? []).filter(Boolean);

/** The current Head of Department: whoever has a "Head, Department…" entry in `positions`. */
export const getHeadOfDepartment = () =>
  staffData.find((l) => getPositions(l).some((p) => /^head, department/i.test(p)));

export const getResearchAreas = (lecturer: Lecturer) =>
  lecturer.researchAreas.map((a) => a.trim()).filter(Boolean);

export const getAwards = (lecturer: Lecturer) => lecturer.awards.filter((a) => a.type.trim() || a.awarder.trim());

export const getPublications = (lecturer: Lecturer) =>
  lecturer.publications.map((p) => p.title.trim()).filter(Boolean);

export const getCollaborators = (lecturer: Lecturer) =>
  lecturer.researchCollaborators.filter((c) => c.collaborator.trim());

export const getProfileParagraphs = (lecturer: Lecturer) =>
  lecturer.profile
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

/* ------------------------------------------------------------------ */
/* Directory view model (serialisable, safe to pass to client comps)   */
/* ------------------------------------------------------------------ */

export type StaffCardData = {
  slug: string;
  href: string;
  name: string;
  honorific: string;
  rankKey: RankKey;
  rankLabel?: string;
  position?: string;
  unit: string;
  image?: StaticImageData;
  researchAreas: string[];
};

export function getStaffDirectory(): StaffCardData[] {
  return staffData.map((lecturer) => {
    const rank = getRank(lecturer);
    return {
      slug: getLecturerSlug(lecturer),
      href: getLecturerHref(lecturer),
      name: getDisplayName(lecturer),
      honorific: lecturer.title,
      rankKey: rank.key,
      rankLabel: rank.label,
      position: getPositions(lecturer)[0],
      unit: lecturer.unit,
      image: getCardImage(lecturer),
      researchAreas: getResearchAreas(lecturer),
    };
  });
}

/** Neighbours in directory order, for "previous / next" navigation on profiles. */
export function getAdjacentLecturers(lecturer: Lecturer) {
  const index = staffData.indexOf(lecturer);
  return {
    previous: index > 0 ? staffData[index - 1] : undefined,
    next: index < staffData.length - 1 ? staffData[index + 1] : undefined,
  };
}

export type { Lecturer };
