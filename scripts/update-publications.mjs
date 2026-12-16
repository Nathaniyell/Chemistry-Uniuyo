// Fetches staff papers from OpenAlex (openalex.org) and saves them in src/lib/fetchedPublications.json.
//
//   npm run update-publications
//
// Everyone in lecturersData.ts with an ORCID iD is included. To keep a wrong paper off the site,
// add its id to src/lib/excludedPublications.json. It uses no packages, so it also runs on GitHub
// without an install (see .github/workflows/update-publications.yml).

import { readFile, writeFile } from "node:fs/promises";

const STAFF_FILE = new URL("../src/lib/lecturersData.ts", import.meta.url);
const OUTPUT_FILE = new URL("../src/lib/fetchedPublications.json", import.meta.url);
const EXCLUDED_FILE = new URL("../src/lib/excludedPublications.json", import.meta.url);

const OPENALEX_TYPES = new Set(["article", "review", "book", "book-chapter"]);
const ORCID_TYPES = new Set(["journal-article", "book", "book-chapter", "conference-paper"]);
const MAX_AUTHORS = 12;

async function getJson(url, headers = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      if (attempt === 4) throw new Error(`${url}: ${error.message}`);
      await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
    }
  }
}

/** Reads names and ORCID iDs out of lecturersData.ts as text, since Node can't import its photos. */
async function readStaff() {
  const entries = (await readFile(STAFF_FILE, "utf8")).split(/\bfullName:\s*"/).slice(1);
  const staff = entries
    .map((entry) => ({
      name: entry.slice(0, entry.indexOf('"')).trim(),
      orcid: entry.match(/\borcid:\s*"[^"]*?(\d{4}-\d{4}-\d{4}-\d{3}[\dX])/)?.[1],
    }))
    .filter((person) => person.orcid);

  const seen = new Map();
  for (const { name, orcid } of staff) {
    if (seen.has(orcid)) throw new Error(`${name} and ${seen.get(orcid)} have the same ORCID iD (${orcid})`);
    seen.set(orcid, name);
  }
  if (staff.length === 0) throw new Error("No ORCID iDs found in lecturersData.ts");
  return staff;
}

// Same rule as slugify() in src/lib/staffPaths.ts.
const slugify = (value) =>
  value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

/** Titles can contain markup such as <i>Zea mays</i> and entities such as &amp;. */
const clean = (text) =>
  (text ?? "")
    .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, name) => ENTITIES[name])
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/\s+/g, " ")
    .replace(/\s*\.$/, "")
    .trim();

function formatSource(work) {
  const { volume, issue, first_page: first, last_page: last } = work.biblio ?? {};
  let source = clean(work.primary_location?.source?.display_name);
  if (source && volume) source += `, ${volume}${issue ? `(${issue})` : ""}`;
  if (source && first) source += `: ${first}${last && last !== first ? `-${last}` : ""}`;
  return source;
}

function formatAuthors(authorships) {
  const names = authorships.map((a) => clean(a.author.display_name));
  return names.length > MAX_AUTHORS ? `${names.slice(0, MAX_AUTHORS).join(", ")}, et al.` : names.join(", ");
}

async function fetchFromOpenAlex(orcid) {
  const papers = [];
  let cursor = "*";
  while (cursor) {
    const params = new URLSearchParams({
      filter: `author.orcid:${orcid}`,
      select: "id,doi,title,publication_year,type,authorships,primary_location,biblio,is_retracted",
      "per-page": "100",
      cursor,
    });
    const page = await getJson(`https://api.openalex.org/works?${params}`);
    for (const work of page.results) {
      if (!work.title || !work.publication_year || work.is_retracted || !OPENALEX_TYPES.has(work.type)) continue;
      papers.push({
        id: work.id.split("/").pop(),
        title: clean(work.title),
        authors: formatAuthors(work.authorships),
        year: String(work.publication_year),
        source: formatSource(work),
        url: work.doi ?? work.primary_location?.landing_page_url ?? undefined,
      });
    }
    cursor = page.results.length ? page.meta.next_cursor : null;
  }
  return papers;
}

/** The person's own ORCID list, for anyone OpenAlex doesn't know yet. It has no author names. */
async function fetchFromOrcid(orcid) {
  const { group = [] } = await getJson(`https://pub.orcid.org/v3.0/${orcid}/works`, { Accept: "application/json" });
  return group
    .map((g) => g["work-summary"][0])
    .filter((w) => ORCID_TYPES.has(w.type) && w["publication-date"]?.year)
    .map((w) => {
      const doi = w["external-ids"]?.["external-id"]?.find((x) => x["external-id-type"] === "doi");
      return {
        id: `orcid-${w["put-code"]}`,
        title: clean(w.title.title.value),
        authors: "",
        year: w["publication-date"].year.value,
        source: clean(w["journal-title"]?.value),
        url: doi ? `https://doi.org/${doi["external-id-value"].replace(/^https?:\/\/(dx\.)?doi\.org\//, "")}` : undefined,
      };
    });
}

const readJson = async (file) => JSON.parse(await readFile(file, "utf8").catch(() => "[]"));

const previous = await readJson(OUTPUT_FILE);
const excluded = new Set((await readJson(EXCLUDED_FILE)).map((entry) => entry.id));
const papers = new Map();

for (const { name, orcid } of await readStaff()) {
  const slug = slugify(name);
  let found = await fetchFromOpenAlex(orcid);
  let from = "OpenAlex";
  if (found.length === 0) {
    found = await fetchFromOrcid(orcid);
    from = "ORCID";
  }
  // A temporary fault at the source must never wipe someone's papers from the site.
  if (found.length === 0 && previous.some((p) => p.staff.includes(slug))) {
    throw new Error(`${name} had papers before but none were returned now. Nothing was changed.`);
  }
  const kept = found.filter((paper) => !excluded.has(paper.id));
  for (const paper of kept) {
    const existing = papers.get(paper.id);
    if (existing) existing.staff.push(slug);
    else papers.set(paper.id, { ...paper, staff: [slug] });
  }
  console.log(`${name}: ${kept.length} from ${from}${found.length > kept.length ? `, ${found.length - kept.length} excluded` : ""}`);
}

// A fixed order keeps the changes in each pull request small.
const result = [...papers.values()].sort((a, b) => b.year.localeCompare(a.year) || a.id.localeCompare(b.id));
await writeFile(OUTPUT_FILE, `${JSON.stringify(result, null, 2)}\n`);

const previousIds = new Set(previous.map((p) => p.id));
const added = result.filter((p) => !previousIds.has(p.id));
console.log(`\n${result.length} papers saved, ${added.length} new.`);

// The pull request description, when run by the GitHub workflow.
if (process.env.SUMMARY_FILE) {
  // "@" would notify a GitHub user of that name, so it is written as an entity.
  const escape = (text) => text.replace(/[\\`*_[\]<>]/g, "\\$&").replace(/@/g, "&#64;");
  const lines = added.map((p) => `- ${escape(p.title)} (${p.year}), ${p.staff.join(", ")}. ID: \`${p.id}\``);
  await writeFile(
    process.env.SUMMARY_FILE,
    [
      added.length ? `${added.length} new staff papers were found:` : "Details of existing papers were updated. No new papers.",
      "",
      ...lines.slice(0, 200),
      "",
      "Merge this to publish them. To keep a wrong paper off the site, add its ID to `src/lib/excludedPublications.json` and delete its entry from `src/lib/fetchedPublications.json` before merging.",
      "",
    ].join("\n")
  );
}
