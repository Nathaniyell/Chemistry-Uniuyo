import Image from "next/image";
import Link from "next/link";
import ResourcesCta from "@/components/ResourcesCta";
import clsx from "clsx";
import type { IconType } from "react-icons";
import {
  HiAcademicCap,
  HiArrowRight,
  HiArrowUpRight,
  HiBeaker,
  HiCalendarDays,
  HiComputerDesktop,
  HiGlobeEuropeAfrica,
  HiSun,
  HiUserGroup,
} from "react-icons/hi2";
import heroImage from "@/public/images/chemistry_lab/cecilia1.jpg";
import NewsCard from "@/components/News/NewsCard";
import StaffCard from "@/components/staff/StaffCard";
import { getNewsCards } from "@/lib/news";
import { publications } from "@/lib/research";
import { HOD_WELCOME } from "@/lib/department";
import {
  getDisplayName,
  getHeadOfDepartment,
  getLecturerHref,
  getProfileImage,
  getStaffDirectory,
} from "@/lib/lecturers";

/* ------------------------------------------------------------------ */
/* Content that only lives on the homepage                             */
/* ------------------------------------------------------------------ */

/** Editorial pick for "Meet our staff": same four people as before, now read from lecturersData. */
const FEATURED_STAFF = ["emmanuel-essien", "helen-etuk", "solomon-shaibu", "ini-umoren"];

const REASONS: { title: string; content: string; icon: IconType; href?: string }[] = [
  {
    title: "Experienced, supportive staff",
    content:
      "Award-winning academics who are committed to guiding students through every stage of their studies.",
    icon: HiAcademicCap,
    href: "/staff/teaching-staff",
  },
  {
    title: "Well-equipped research facilities",
    content:
      "A newly commissioned Chemistry Research Laboratory and instrumentation for advanced, innovative research.",
    icon: HiBeaker,
    href: "/resources",
  },
  {
    title: "Modern e-resources",
    content: "Access to current e-resources through the university library to support study and research.",
    icon: HiComputerDesktop,
    href: "/resources",
  },
  {
    title: "International collaborations",
    content:
      "MOUs with institutions and research centres abroad, enabling exchange programmes and joint research.",
    icon: HiGlobeEuropeAfrica,
  },
  {
    title: "Active student associations",
    content:
      "SCSN for undergraduates, GRASA for graduate students, and an International Student Chapter of the American Chemical Society.",
    icon: HiUserGroup,
    href: "/students",
  },
  {
    title: "Peaceful, serene environment",
    content: "A tranquil and safe campus setting that is conducive to learning and research.",
    icon: HiSun,
  },
];

const PROGRAMMES = [
  {
    level: "Undergraduate",
    degree: "B.Sc. Chemistry",
    summary:
      "A four-year programme building a strong foundation in chemical principles, laboratory technique and practical application.",
    href: "/programmes/undergraduate",
    tags: ["4 years", "Laboratory-based", "SIWES placement"],
  },
  {
    level: "Postgraduate",
    degree: "M.Sc. & Ph.D.",
    summary:
      "Research degrees with specialisations in Industrial, Environmental, Physical, Organic, Inorganic and Analytical Chemistry.",
    href: "/programmes/postgraduate",
    tags: ["6 specialisations", "Research-led", "Supervised theses"],
  },
];

/* ------------------------------------------------------------------ */

export default function Home() {
  const directory = getStaffDirectory();
  const featuredStaff = FEATURED_STAFF.map((slug) => directory.find((s) => s.slug === slug)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s)
  );
  const professors = directory.filter((s) => s.rankKey === "professor").length;
  const units = new Set(directory.map((s) => s.unit)).size;

  // Read from the staff data, so the homepage updates when the HOD changes.
  const hod = getHeadOfDepartment();

  const [latest, ...moreNews] = getNewsCards(5);
  const research = publications.slice(0, 3);

  return (
    <div className="overflow-x-hidden bg-white leading-normal">
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="pointer-events-none absolute -left-32 top-1/3 size-[28rem] rounded-full bg-blue-500/20 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-secondary/25 blur-3xl" aria-hidden />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">
              Faculty of Physical Sciences · University of Uyo
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
              Department of Chemistry
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100">
              A vibrant hub of scientific inquiry and discovery. Our lecturers and professors, research
              facilities and dynamic curriculum foster hands-on learning and interdisciplinary collaboration.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/programmes/undergraduate"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-900/30 transition hover:bg-orange-500"
              >
                Explore programmes
                <HiArrowRight aria-hidden />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white hover:text-blue-900"
              >
                About the department
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/20">
              <Image
                src={heroImage}
                alt="A researcher working at a laboratory bench in the Department of Chemistry"
                fill
                priority
                placeholder="blur"
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>

            {latest && (
              <Link
                href={latest.href}
                className="group relative mx-4 -mt-12 flex items-start gap-3 rounded-2xl bg-white p-4 text-slate-800 shadow-xl transition hover:-translate-y-0.5 sm:absolute sm:-bottom-8 sm:-left-8 sm:mx-0 sm:mt-0 sm:max-w-sm"
              >
                <span className="mt-0.5 rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-orange-700">
                  Latest
                </span>
                <span className="min-w-0">
                  <span className="line-clamp-2 text-sm font-semibold leading-snug group-hover:text-primary">
                    {latest.title}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">{latest.date.label}</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section aria-label="Department at a glance" className="border-b border-slate-200 bg-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-slate-200 px-4 sm:px-6 md:grid-cols-4 md:divide-x lg:px-8">
          {[
            { value: directory.length, label: "Academic staff" },
            { value: professors, label: "Professors" },
            { value: 3, label: "Degree programmes" },
            { value: units, label: "Research units" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-4 py-8 text-center md:py-10">
              <dt className="mt-1 text-sm text-slate-500">{s.label}</dt>
              <dd className="text-3xl font-bold text-blue-950 md:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------------- News ---------------- */}
      <Section
        id="news"
        eyebrow="What's happening"
        title="News and events"
        action={{ href: "/recent-news", label: "All news" }}
        className="bg-slate-50"
      >
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          {latest && <NewsCard news={latest} />}
          <ul className="flex flex-col divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
            {moreNews.map((n) => (
              <li key={n.slug}>
                <Link href={n.href} className="group flex flex-col gap-1.5 py-5">
                  <span className="flex items-center gap-2 text-xs text-slate-500">
                    <HiCalendarDays className="size-3.5" aria-hidden />
                    <time dateTime={n.date.iso}>{n.date.label}</time>
                    <span aria-hidden>·</span>
                    {n.category}
                  </span>
                  <span className="line-clamp-2 font-semibold leading-snug text-blue-950 group-hover:text-primary">
                    {n.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---------------- Welcome from HOD ---------------- */}
      {hod && (
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[300px_1fr] lg:gap-16 lg:px-8">
            <Link href={getLecturerHref(hod)} className="group relative mx-auto block w-64 md:w-full">
              <div className="absolute -inset-3 -rotate-2 rounded-3xl bg-orange-100" aria-hidden />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src={getProfileImage(hod)}
                  alt={`Portrait of ${hod.title} ${getDisplayName(hod)}`}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 768px) 256px, 300px"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </Link>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Welcome from the Head of Department</p>
              <blockquote className="mt-5 border-l-4 border-primary pl-6 text-lg leading-relaxed text-slate-700 md:text-xl md:leading-9">
                <p>{HOD_WELCOME[0]}</p>
              </blockquote>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pl-7">
                <div>
                  <p className="font-bold text-blue-950">
                    {hod.title} {getDisplayName(hod)}
                  </p>
                  <p className="text-sm text-slate-500">Head, Department of Chemistry</p>
                </div>
                <Link href="/about#welcome" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  Read the full welcome <HiArrowRight aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------------- Why study ---------------- */}
      <Section eyebrow="Why Uniuyo Chemistry" title="Why study chemistry with us?" className="bg-slate-50">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ title, content, icon: Icon, href }) => {
            const body = (
              <>
                <span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-primary ring-1 ring-inset ring-blue-100 transition group-hover:bg-primary group-hover:text-white">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-blue-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{content}</p>
                {href && (
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Learn more <HiArrowRight className="transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                )}
              </>
            );
            const cls = "group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition";
            return (
              <li key={title}>
                {href ? (
                  <Link href={href} className={clsx(cls, "hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg")}>
                    {body}
                  </Link>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ---------------- Programmes ---------------- */}
      <Section eyebrow="Study with us" title="Undergraduate and postgraduate programmes">
        <div className="grid gap-6 md:grid-cols-2">
          {PROGRAMMES.map((p, i) => (
            <Link
              key={p.href}
              href={p.href}
              className={clsx(
                "group relative flex flex-col overflow-hidden rounded-3xl p-8 transition hover:-translate-y-1 hover:shadow-2xl md:p-10",
                i === 0 ? "bg-blue-900 text-white" : "bg-orange-50 text-blue-950 ring-1 ring-inset ring-orange-200"
              )}
            >
              <span className={clsx("text-sm font-semibold uppercase tracking-[0.2em]", i === 0 ? "text-orange-300" : "text-secondary")}>
                {p.level}
              </span>
              <h3 className="mt-3 text-3xl font-bold">{p.degree}</h3>
              <p className={clsx("mt-4 max-w-md leading-relaxed", i === 0 ? "text-blue-100" : "text-slate-600")}>{p.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className={clsx(
                      "rounded-full px-3 py-1 text-xs font-medium",
                      i === 0 ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-white text-slate-700 ring-1 ring-orange-200"
                    )}
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                View programme
                <HiArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* ---------------- Staff ---------------- */}
      <Section
        eyebrow="Our people"
        title="Meet our staff"
        action={{ href: "/staff/teaching-staff", label: `All ${directory.length} academic staff` }}
        className="bg-slate-50"
      >
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredStaff.map((s) => (
            <li key={s.slug}>
              <StaffCard staff={s} />
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------- Research ---------------- */}
      <Section
        eyebrow="Research"
        title="Recent theses and dissertations"
        action={{ href: "/research", label: "All research" }}
      >
        <ul className="grid gap-6 md:grid-cols-3">
          {research.map((r) => (
            <li key={r.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-semibold uppercase text-blue-700 ring-1 ring-inset ring-blue-600/20">
                  {r.type === "phd" ? "Ph.D." : r.type === "msc" ? "M.Sc." : "B.Sc."}
                </span>
                {r.unit && <span className="capitalize text-slate-500">{r.unit} chemistry</span>}
                <span className="text-slate-400" aria-hidden>·</span>
                <span className="capitalize text-slate-500">{r.published_at.toLowerCase()}</span>
              </div>
              <h3 className="mt-4 line-clamp-4 font-bold leading-snug text-blue-950">{r.title}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{r.desc}</p>
              <dl className="mt-5 space-y-1 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <div>
                  <dt className="inline font-semibold text-slate-700">Author: </dt>
                  <dd className="inline capitalize">{r.author.toLowerCase()}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-slate-700">Supervisor: </dt>
                  <dd className="inline">{r.supervisor}</dd>
                </div>
              </dl>
              {r.href && (
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary hover:underline"
                >
                  Read the abstract (PDF) <HiArrowUpRight aria-hidden />
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <ResourcesCta />
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Section({
  id,
  eyebrow,
  title,
  action,
  className,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  action?: { href: string; label: string };
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={clsx("py-20", className)} aria-labelledby={id ? `${id}-heading` : undefined}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">{eyebrow}</p>
            <h2 id={id ? `${id}-heading` : undefined} className="mt-2 text-3xl font-bold leading-tight text-blue-950 md:text-4xl">
              {title}
            </h2>
          </div>
          {action && (
            <Link href={action.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
              {action.label} <HiArrowRight aria-hidden />
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
