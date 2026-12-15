import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import clsx from "clsx";
import type { IconType } from "react-icons";
import { FaLinkedin, FaOrcid } from "react-icons/fa6";
import { SiGooglescholar, SiScopus } from "react-icons/si";
import {
  HiArrowLeft,
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiEnvelope,
  HiGlobeAlt,
  HiMapPin,
} from "react-icons/hi2";
import { Breadcrumbs } from "@/components";
import { getUnitStyle } from "@/components/staff/unitStyles";
import placeholder from "@/public/empty-user.jpg";
import {
  TEACHING_STAFF_PATH,
  getAdjacentLecturers,
  getAllLecturerSlugs,
  getAwards,
  getCollaborators,
  getDisplayName,
  getEmails,
  getExperience,
  getLecturerBySlug,
  getLecturerHref,
  getPositions,
  getProfileImage,
  getProfileParagraphs,
  getPublications,
  getRank,
  getResearchAreas,
  isEducation,
  type Lecturer,
} from "@/lib/lecturers";
import { getThesesSupervisedBy, type Thesis } from "@/lib/research";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getAllLecturerSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const lecturer = getLecturerBySlug(params.slug);
  if (!lecturer) return { title: "Staff member not found" };

  const name = `${lecturer.title} ${getDisplayName(lecturer)}`;
  const rank = getRank(lecturer).label;
  const areas = getResearchAreas(lecturer);
  const description =
    getProfileParagraphs(lecturer)[0]?.replace(/<[^>]+>/g, "").slice(0, 160) ??
    `${name}${rank ? `, ${rank}` : ""}, Department of Chemistry, University of Uyo.${
      areas.length ? ` Research interests: ${areas.slice(0, 4).join(", ")}.` : ""
    }`;
  const image = getProfileImage(lecturer);

  return {
    title: rank ? `${name} – ${rank}` : name,
    description,
    keywords: [getDisplayName(lecturer), lecturer.unit, "Department of Chemistry", "University of Uyo", ...areas],
    alternates: { canonical: getLecturerHref(lecturer) },
    openGraph: {
      type: "profile",
      title: name,
      description,
      images: image ? [{ url: image.src, width: image.width, height: image.height, alt: name }] : undefined,
    },
  };
}


export default function LecturerProfilePage({ params }: Props) {
  const lecturer = getLecturerBySlug(params.slug);
  if (!lecturer) notFound();

  const name = getDisplayName(lecturer);
  const fullTitle = `${lecturer.title} ${name}`;
  const rank = getRank(lecturer);
  const positions = getPositions(lecturer);
  const emails = getEmails(lecturer);
  const image = getProfileImage(lecturer) ?? placeholder;
  const unitStyle = getUnitStyle(lecturer.unit);

  const paragraphs = getProfileParagraphs(lecturer);
  const areas = getResearchAreas(lecturer);
  const projects = (lecturer.researchProjects ?? []).filter(Boolean);
  const experience = getExperience(lecturer);
  const career = experience.filter((e) => !isEducation(e.title));
  const education = experience.filter((e) => isEducation(e.title));
  const awards = getAwards(lecturer);
  const collaborators = getCollaborators(lecturer);
  const publications = getPublications(lecturer);
  const theses = getThesesSupervisedBy(lecturer);
  const { previous, next } = getAdjacentLecturers(lecturer);

  const links: { href: string; label: string; icon: IconType }[] = [
    { href: lecturer.googleScholar, label: "Google Scholar", icon: SiGooglescholar },
    { href: lecturer.scopus, label: "Scopus", icon: SiScopus },
    { href: lecturer.orcid, label: "ORCID", icon: FaOrcid },
    { href: lecturer.linkedIn, label: "LinkedIn", icon: FaLinkedin },
    { href: lecturer.website, label: "Website", icon: HiGlobeAlt },
  ].filter((l) => /^https?:\/\//.test(l.href.trim()));

  const sections = [
    { id: "overview", label: "Overview", show: paragraphs.length > 0 },
    { id: "research", label: "Research", show: areas.length > 0 || projects.length > 0 },
    { id: "career", label: "Career", show: career.length > 0 },
    { id: "education", label: "Education", show: education.length > 0 },
    { id: "awards", label: "Awards", show: awards.length > 0 },
    { id: "collaborators", label: "Collaborators", show: collaborators.length > 0 },
    { id: "publications", label: "Publications", show: publications.length > 0 },
    { id: "theses", label: "Theses supervised", show: theses.length > 0 },
  ].filter((s) => s.show);

  const isSparse = paragraphs.length === 0 && publications.length === 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    honorificPrefix: lecturer.title,
    jobTitle: rank.label,
    email: emails[0] ? `mailto:${emails[0]}` : undefined,
    knowsAbout: areas,
    sameAs: links.map((l) => l.href),
    worksFor: {
      "@type": "CollegeOrUniversity",
      name: "Department of Chemistry, University of Uyo",
      url: "https://chemistry.uniuyo.edu.ng",
    },
  };

  return (
    <article className="bg-slate-50 leading-normal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ---------------- Hero ---------------- */}
      <header className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_ol]:flex-wrap [&_svg]:!text-blue-300">
            <Breadcrumbs
              array={[
                { title: "Teaching Staff", href: TEACHING_STAFF_PATH },
                { title: fullTitle, href: getLecturerHref(lecturer) },
              ]}
            />
          </div>

          <div className="grid gap-8 pb-10 pt-4 md:grid-cols-[260px_1fr] md:items-end md:pb-0 lg:grid-cols-[300px_1fr] lg:gap-12">
            <div className="relative mx-auto aspect-[4/5] w-56 overflow-hidden rounded-2xl bg-blue-900 shadow-2xl ring-4 ring-white/90 md:mb-[-3rem] md:w-full">
              <Image
                src={image}
                alt={`Portrait of ${fullTitle}`}
                fill
                priority
                placeholder="blur"
                sizes="(max-width: 768px) 224px, 300px"
                className="object-cover object-top"
              />
            </div>

            <div className="text-center md:pb-12 md:text-left">
              <span
                className={clsx(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
                  unitStyle.badge
                )}
              >
                <span className={clsx("size-1.5 rounded-full", unitStyle.dot)} aria-hidden />
                {lecturer.unit}
              </span>
              <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{fullTitle}</h1>
              {rank.label && <p className="mt-2 text-lg text-blue-100">{rank.label}</p>}

              {positions.length > 0 && (
                <ul className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                  {positions.map((p) => (
                    <li key={p} className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-white shadow">
                      {p}
                    </li>
                  ))}
                </ul>
              )}

              {links.length > 0 && (
                <ul className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
                  {links.map(({ href, label, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20 transition hover:bg-white hover:text-blue-900"
                      >
                        <Icon className="size-4" aria-hidden />
                        {label}
                        <HiArrowTopRightOnSquare className="size-3.5 opacity-60" aria-hidden />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ---------------- Body ---------------- */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[260px_1fr] md:pt-20 lg:grid-cols-[300px_1fr] lg:gap-12 lg:px-8">
        <aside className="flex flex-col gap-6 md:sticky md:top-28 md:self-start">
          <Card title="Contact">
            <dl className="flex flex-col gap-4 text-sm">
              <ContactRow icon={HiEnvelope} label="Email">
                {emails.length > 0 ? (
                  emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className="block break-all text-primary hover:underline">
                      {email}
                    </a>
                  ))
                ) : (
                  <span className="text-slate-500">Not yet listed</span>
                )}
              </ContactRow>
              <ContactRow icon={HiMapPin} label="Office">
                {lecturer.officeNo ? (
                  <>
                    {lecturer.officeNo}
                    <span className="block text-slate-500">Faculty of Science Building, University of Uyo</span>
                  </>
                ) : (
                  <span className="text-slate-500">Department of Chemistry, University of Uyo</span>
                )}
              </ContactRow>
            </dl>
          </Card>

          {sections.length > 1 && (
            <nav aria-label="On this page" className="hidden md:block">
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">On this page</p>
              <ul className="flex flex-col">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 transition hover:bg-white hover:text-primary"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>

        <div className="flex min-w-0 flex-col gap-6">
          {isSparse && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
              <p className="font-semibold">This profile is being updated.</p>
              <p className="mt-1">
                A full biography and publication list for {fullTitle} will be added soon. In the meantime, please
                contact the Department of Chemistry office.
              </p>
            </div>
          )}

          {paragraphs.length > 0 && (
            <Section id="overview" title="Overview">
              <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-slate-700">
                {paragraphs.map((p, i) => (
                  // Profile text is authored in lecturersData and may contain <i> for species names.
                  <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </div>
            </Section>
          )}

          {(areas.length > 0 || projects.length > 0) && (
            <Section id="research" title="Research">
              {areas.length > 0 && (
                <>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">Interests</h3>
                  <ul className="flex flex-wrap gap-2">
                    {areas.map((area) => (
                      <li
                        key={area}
                        className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm text-blue-900 ring-1 ring-inset ring-blue-100"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {projects.length > 0 && (
                <>
                  <h3 className="mb-3 mt-6 text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Current projects
                  </h3>
                  <ul className="flex list-disc flex-col gap-2 pl-5 text-slate-700 marker:text-secondary">
                    {projects.map((project, i) => (
                      <li key={i} dangerouslySetInnerHTML={{ __html: project }} />
                    ))}
                  </ul>
                </>
              )}
            </Section>
          )}

          {career.length > 0 && (
            <Section id="career" title="Career & Appointments">
              <Timeline items={career.map((e) => ({ primary: e.title, meta: e.year }))} />
            </Section>
          )}

          {education.length > 0 && (
            <Section id="education" title="Education">
              <Timeline items={education.map((e) => ({ primary: e.title, meta: e.year }))} />
            </Section>
          )}

          {awards.length > 0 && (
            <Section id="awards" title="Selected awards">
              <Timeline
                items={awards.map((a) => ({
                  primary: a.type,
                  secondary: a.awarder,
                  meta: a.year,
                }))}
              />
            </Section>
          )}

          {collaborators.length > 0 && (
            <Section id="collaborators" title="Research collaborators">
              <ul className="grid gap-3 sm:grid-cols-2">
                {collaborators.map((c, i) => (
                  <li key={i} className="rounded-xl border border-slate-200 p-4">
                    <p className="font-semibold text-slate-800">{c.collaborator}</p>
                    {c.title && <p className="mt-1 text-sm text-slate-500">{c.title}</p>}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {publications.length > 0 && (
            <Section id="publications" title="Selected publications" count={publications.length}>
              <PublicationList publications={publications} />
            </Section>
          )}

          {theses.length > 0 && (
            <Section id="theses" title="Theses supervised" count={theses.length}>
              <ThesisList theses={theses} />
            </Section>
          )}

          <ProfileNav previous={previous} next={next} />
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Small presentational pieces                                         */
/* ------------------------------------------------------------------ */

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</h2>
      {children}
    </div>
  );
}

function ContactRow({ icon: Icon, label, children }: { icon: IconType; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
      <div className="min-w-0">
        <dt className="font-semibold text-slate-800">{label}</dt>
        <dd className="mt-0.5 text-slate-700">{children}</dd>
      </div>
    </div>
  );
}

function Section({
  id,
  title,
  count,
  children,
}: {
  id: string;
  title: string;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 id={`${id}-heading`} className="mb-5 flex items-center gap-2 text-xl font-bold text-blue-950">
        {title}
        {count !== undefined && <span className="text-sm font-normal text-slate-400">{count}</span>}
      </h2>
      {children}
    </section>
  );
}

function Timeline({ items }: { items: { primary: string; secondary?: string; meta?: string }[] }) {
  return (
    <ol className="relative flex flex-col gap-5 border-l-2 border-slate-200 pl-6">
      {items.map((item, i) => (
        <li key={i} className="relative">
          <span
            className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-white bg-primary ring-2 ring-primary/20"
            aria-hidden
          />
          {item.meta && <p className="text-xs font-semibold uppercase tracking-wide text-secondary">{item.meta}</p>}
          <p className="mt-0.5 text-slate-800">{item.primary}</p>
          {item.secondary && <p className="text-sm text-slate-500">{item.secondary}</p>}
        </li>
      ))}
    </ol>
  );
}

const INITIAL_PUBLICATIONS = 8;

function PublicationList({ publications }: { publications: string[] }) {
  const head = publications.slice(0, INITIAL_PUBLICATIONS);
  const rest = publications.slice(INITIAL_PUBLICATIONS);
  const item = (title: string, n: number) => (
    <li key={n} className="flex gap-4 text-slate-700">
      <span className="w-6 shrink-0 text-right text-sm font-semibold tabular-nums text-slate-400">{n}</span>
      <span>{title}</span>
    </li>
  );

  return (
    <>
      <ol className="flex flex-col gap-4">{head.map((t, i) => item(t, i + 1))}</ol>
      {rest.length > 0 && (
        // Native <details> keeps this a server component and works without JavaScript.
        <details className="group mt-4">
          <summary className="cursor-pointer list-none text-sm font-semibold text-primary hover:underline [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show all {publications.length} publications</span>
            <span className="hidden group-open:inline">Show fewer</span>
          </summary>
          <ol className="mt-4 flex flex-col gap-4">{rest.map((t, i) => item(t, i + 1 + INITIAL_PUBLICATIONS))}</ol>
        </details>
      )}
    </>
  );
}

function ThesisList({ theses }: { theses: Thesis[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {theses.map((t) => (
        <li key={t.slug}>
          <Link href={t.href} className="font-medium text-primary hover:underline">
            {t.title}
          </Link>
          <p className="mt-0.5 text-sm text-slate-500">
            {t.author}, {t.kind}, {t.year}
          </p>
        </li>
      ))}
    </ul>
  );
}

function ProfileNav({ previous, next }: { previous?: Lecturer; next?: Lecturer }) {
  const label = (l: Lecturer) => `${l.title} ${getDisplayName(l)}`;
  return (
    <nav aria-label="More staff" className="mt-4 grid gap-3 sm:grid-cols-3">
      {previous ? (
        <Link
          href={getLecturerHref(previous)}
          className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm transition hover:border-primary/40"
        >
          <HiArrowLeft className="shrink-0 text-primary transition group-hover:-translate-x-0.5" aria-hidden />
          <span>
            <span className="block text-xs text-slate-500">Previous</span>
            <span className="font-semibold text-slate-800">{label(previous)}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
      <Link
        href={TEACHING_STAFF_PATH}
        className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-primary transition hover:border-primary/40"
      >
        All teaching staff
      </Link>
      {next ? (
        <Link
          href={getLecturerHref(next)}
          className="group flex items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-right text-sm transition hover:border-primary/40"
        >
          <span>
            <span className="block text-xs text-slate-500">Next</span>
            <span className="font-semibold text-slate-800">{label(next)}</span>
          </span>
          <HiArrowRight className="shrink-0 text-primary transition group-hover:translate-x-0.5" aria-hidden />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
