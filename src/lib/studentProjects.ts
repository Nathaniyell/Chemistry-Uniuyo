import { getDisplayName, getLecturerBySlug, getLecturerHref } from "./lecturers";
import type { PersonLink } from "./research";
import { eighteenSeries, seventeenSeries, sixteenSeries } from "./undergraduateProject";

export const STUDENTS_PATH = "/students";
export const PROJECTS_PATH = `${STUDENTS_PATH}/projects`;

/** Plain data for the projects page. */
export type StudentProject = {
  id: string;
  title: string;
  author: string;
  regNumber: string;
  session: string;
  supervisor: PersonLink;
};

const SESSIONS = [
  { session: "2021/2022", projects: eighteenSeries },
  { session: "2020/2021", projects: seventeenSeries },
  { session: "2019/2020", projects: sixteenSeries },
];

/* ------------------------------------------------------------------ */
/* The lists were typed in capitals, so names and titles are tidied    */
/* ------------------------------------------------------------------ */

const SMALL_WORDS = new Set(
  "a an and are as at by for from in into is of on onto or some the their to using with within".split(" ")
);

// Formulas, units and abbreviations that must not become "Hcl" or "Dft".
const FIXED_WORDS: Record<string, string> = Object.fromEntries(
  "HCl H2SO4 H3PO4 NO2 Cd2+ Pb2+ Cr3+ Zn2+ GC MS DCM DFT UV HEDTA SDS II III IV VI IR ICP OES pH DNA NMR FTIR LGA".split(" ").map((w) => [w.toUpperCase(), w])
);

const capitalise = (word: string) => word.replace(/[A-Z]/, "\u0000$&").toLowerCase().replace(/\u0000(.)/, (_, c) => c.toUpperCase());

function tidyTitle(title: string) {
  let first = true;
  return title
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[A-Za-z0-9+'’]+/g, (word) => {
      const isFirst = first;
      first = false;
      if (FIXED_WORDS[word.toUpperCase()]) return FIXED_WORDS[word.toUpperCase()];
      if (word !== word.toUpperCase()) return word; // Already typed properly, e.g. "icaco".
      if (!isFirst && SMALL_WORDS.has(word.toLowerCase())) return word.toLowerCase();
      return capitalise(word);
    })
    .replace(/Bisphenol-a\b/g, "Bisphenol-A");
}

/** "EZE, EMMANUEL NWACHINEMERE" becomes "Emmanuel Nwachinemere Eze". */
function tidyName(name: string) {
  const [surname, given] = name.split(",").map((part) => part.trim());
  return (given ? `${given} ${surname}` : surname).replace(/[A-Za-z'’]+/g, capitalise);
}

/* ------------------------------------------------------------------ */
/* Supervisors                                                         */
/* ------------------------------------------------------------------ */

// Every way each member of staff is written in the lists, without titles and full stops.
const STAFF_SPELLINGS: Record<string, string[]> = {
  "atim-johnson": ["A S JOHNSON", "S A JOHNSON"],
  "basil-ita": ["B N ITA"],
  "bassey-antia": ["B S ANTIA"],
  "edu-inam": ["E J INAM", "EDU J INAM"],
  "ekemini-ituen": ["E ITUEN", "E B ITUEN"],
  "ekerete-boekom": ["E BOEKOM", "E J BOEKOM"],
  "emmanuel-dan": ["E U DAN"],
  "emmanuel-essien": ["E E ESSIEN"],
  "emmanuel-uwah": ["E I UWAH"],
  "eno-moses": ["E MOSES", "E A MOSES"],
  "enobong-david": ["E DAVID", "E M DAVID"],
  "godwin-ebong": ["G A EBONG"],
  "godwin-enin": ["G N ENIN"],
  "helen-etuk": ["H ETUK", "H S ETUK"],
  "idongesit-anweting": ["I B ANWETING"],
  "imaobong-daniel": ["I E DANIEL"],
  "imaobong-udousoro": ["I I UDOUSORO"],
  "inemesit-akpan": ["I A AKPAN"],
  "ini-umoren": ["I UMOREN", "I U UMOREN"],
  "itoro-udo": ["I UDO", "I E UDO", "ITORO UDO", "ITORO E UDO", "ITORO UDOH"],
  "nzikhayel-simon": ["N SIMON"],
  "okon-abakedi": ["O U ABAKEDI"],
  "solomon-shaibu": ["S SHAIBU", "S E SHAIBU"],
  "victor-ekpo": ["V F EKPO"],
  "victor-mkpenie": ["V N MKPENIE"],
};

// Former staff have no profile to link to.
const OTHER_SUPERVISORS: Record<string, string> = {
  "A P UDOH": "Prof. A. P. Udoh",
  "I UDOH": "Dr. I. Udoh",
  "IMAOBONG EKWERE": "Dr. Imaobong Ekwere",
  "J E ASUQUO": "Dr. J. E. Asuquo",
  "M SIMON": "Dr. M. Simon",
  "U D AKPABIO": "Prof. U. D. Akpabio",
  "U E UDO": "Dr. Uwemedimo E. Udo",
  "UWEMEDIMO E UDO": "Dr. Uwemedimo E. Udo",
};

const slugBySpelling = new Map(
  Object.entries(STAFF_SPELLINGS).flatMap(([slug, spellings]) => spellings.map((s) => [s, slug] as const))
);

function getSupervisor(raw: string): PersonLink {
  const key = raw
    .toUpperCase()
    .replace(/\(MRS\.?\)/, "")
    .replace(/[.,]/g, " ")
    .replace(/^\s*(?:DR|DE|PROF|MRS|MR|MISS)\s/, "")
    .replace(/\s+/g, " ")
    .trim();
  const lecturer = getLecturerBySlug(slugBySpelling.get(key) ?? "");
  if (!lecturer) return { name: OTHER_SUPERVISORS[key] ?? raw };
  const title = lecturer.title === "Professor" ? "Prof." : lecturer.title;
  return { name: `${title} ${getDisplayName(lecturer)}`, href: getLecturerHref(lecturer) };
}

const allProjects: StudentProject[] = SESSIONS.flatMap(({ session, projects }) =>
  projects.map((p) => ({
    id: `${session.slice(0, 4)}-${p.sn}`,
    title: tidyTitle(p.topic),
    author: tidyName(p.name),
    regNumber: p.regNumber.trim(),
    session,
    supervisor: getSupervisor(p.supervisor),
  }))
);

/** Newest session first. */
export const getStudentProjects = () => allProjects;
