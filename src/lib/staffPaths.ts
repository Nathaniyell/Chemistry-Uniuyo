// Data-free URL helpers: safe to import from client components without bundling lecturersData.

export const TEACHING_STAFF_PATH = "/staff/teaching-staff";

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const getLecturerHref = (nameOrLecturer: string | { fullName: string }) =>
  `${TEACHING_STAFF_PATH}/${slugify(typeof nameOrLecturer === "string" ? nameOrLecturer : nameOrLecturer.fullName)}`;
