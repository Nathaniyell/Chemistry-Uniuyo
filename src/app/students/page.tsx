import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  HiAcademicCap,
  HiArrowRight,
  HiBookOpen,
  HiBuildingLibrary,
  HiCheck,
  HiComputerDesktop,
  HiMapPin,
  HiUserGroup,
} from "react-icons/hi2";
import { Breadcrumbs } from "@/components";
import NewsCard from "@/components/News/NewsCard";
import ResourcesCta from "@/components/ResourcesCta";
import { NEWS_PATH, getNewsBySlug, getNewsCards, toNewsCard } from "@/lib/news";
import { THESES_PATH } from "@/lib/researchPaths";
import { TEACHING_STAFF_PATH } from "@/lib/staffPaths";
import { PROJECTS_PATH, STUDENTS_PATH, getStudentProjects } from "@/lib/studentProjects";
import acsLogo from "@/public/images/acs-logo.png";
import orientationPhoto from "@/public/images/orientation/orientation3.jpg";

export const metadata: Metadata = {
  title: "Students",
  description:
    "For chemistry students at the University of Uyo: courses, handbook, e-resources, student associations, news and undergraduate projects.",
  alternates: { canonical: STUDENTS_PATH },
};

const QUICK_LINKS: { title: string; text: string; href: string; icon: IconType }[] = [
  {
    title: "Undergraduate courses",
    text: "What you take in each year of the B.Sc.",
    href: "/programmes/undergraduate",
    icon: HiAcademicCap,
  },
  {
    title: "Postgraduate programmes",
    text: "M.Sc. and Ph.D. study.",
    href: "/programmes/postgraduate",
    icon: HiBuildingLibrary,
  },
  {
    title: "Student handbook",
    text: "Rules, grading and course information.",
    href: "/resources#handbook",
    icon: HiBookOpen,
  },
  {
    title: "E-resources",
    text: "Available through the university library.",
    href: "/resources#e-resources",
    icon: HiComputerDesktop,
  },
  {
    title: "Find a lecturer",
    text: "Research areas and contact details.",
    href: TEACHING_STAFF_PATH,
    icon: HiUserGroup,
  },
];

type Association = { short: string; name?: string; members?: string; text: string; benefits: string[]; storySlug?: string };

const ASSOCIATIONS: Association[] = [
  {
    short: "SCSN",
    name: "Students' Chemical Society of Nigeria",
    members: "undergraduates",
    text: "Take part in local research, meet people in industry and develop professionally.",
    benefits: ["Local industry connections", "Research opportunities", "Professional workshops"],
    storySlug:
      "students-chemical-society-of-nigeria-organizes-tradefair-to-encourage-budding-talents-and-entrepreneurs-within-the-department",
  },
  {
    short: "ACS",
    name: "American Chemical Society International Student Chapter",
    text: "Connect with one of the world's largest scientific societies through its student chapter here in Uyo.",
    benefits: ["Access to ACS publications", "Career development resources", "Networking opportunities"],
    storySlug: "miss-blessing-umoh-wins-acs-nigeria-volunteer-of-the-year-award",
  },
  {
    short: "GRASA",
    members: "postgraduates",
    text: "The association for graduate students in the department. Ask at the General Office for details.",
    benefits: [],
  },
];

// Events worth keeping in view after newer stories push them down the news page.
const STUDENT_LIFE = [
  "university-of-uyo-chemistry-students-participate-in-akwa-ibom-tech-week-2025",
  "department-of-chemistry-holds-welcome-orientation-for-freshmen-and-women",
  "university-of-uyo-confers-bachelor-of-science-degrees-to-class-of-2023-chemistry-graduates-at-convocation",
];

function getStory(slug: string) {
  const story = getNewsBySlug(slug);
  // Stops the build, so a renamed story can't leave a broken link here.
  if (!story) throw new Error(`students page: no news story "${slug}"`);
  return toNewsCard(story);
}

const HEADING = "text-2xl font-bold text-blue-950";

export default function StudentsPage() {
  const latestNews = getNewsCards()
    .filter((news) => news.category === "Students")
    .slice(0, 3);
  const projects = getStudentProjects();
  const sessions = Array.from(new Set(projects.map((p) => p.session)));

  return (
    <main className="min-h-screen">
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs array={[{ title: "Students", href: STUDENTS_PATH }]} />
          </div>
          <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">Students</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-blue-100">
                Courses, study materials, associations and news for chemistry students, and the projects past students
                have worked on.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={PROJECTS_PATH}
                  className="rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
                >
                  Browse student projects
                </Link>
                <a
                  href="#associations"
                  className="rounded-full border border-blue-300 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Join an association
                </a>
              </div>
            </div>
            <Image
              src={orientationPhoto}
              alt="New chemistry students standing together at the 2025 welcome orientation"
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 600px"
              className="aspect-[3/2] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section aria-labelledby="links-heading" className="pt-12">
          <h2 id="links-heading" className={`${HEADING} border-b border-slate-200 pb-3`}>
            Study and support
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {QUICK_LINKS.map(({ title, text, href, icon: Icon }) => (
              <li key={title}>
                <Link
                  href={href}
                  className="group flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-5 leading-normal shadow-sm transition hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 lg:flex-col"
                >
                  <Icon className="size-7 shrink-0 text-secondary" aria-hidden />
                  <span>
                    <span className="block font-bold text-blue-950 group-hover:text-primary">{title}</span>
                    <span className="mt-1 block text-sm text-slate-600">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="associations" aria-labelledby="associations-heading" className="scroll-mt-28 pt-16">
          <h2 id="associations-heading" className={`${HEADING} border-b border-slate-200 pb-3`}>
            Student associations
          </h2>
          <ul className="mt-6 grid gap-6 lg:grid-cols-3">
            {ASSOCIATIONS.map((association) => {
              const story = association.storySlug ? getStory(association.storySlug) : undefined;
              return (
                <li
                  key={association.short}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 leading-normal shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-blue-950">{association.short}</h3>
                      {association.members && (
                        <p className="mt-1 text-sm font-semibold text-orange-700">For {association.members}</p>
                      )}
                    </div>
                    {association.short === "ACS" && <Image src={acsLogo} alt="" sizes="56px" className="size-14" />}
                  </div>
                  {association.name && <p className="mt-1 font-semibold text-slate-700">{association.name}</p>}
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{association.text}</p>
                  {association.benefits.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      {association.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2">
                          <HiCheck className="size-4 shrink-0 text-secondary" aria-hidden />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  )}
                  {story && (
                    <Link
                      href={story.href}
                      className="group mt-auto block pt-6 text-sm text-slate-600 hover:text-primary"
                    >
                      <span className="block border-t border-slate-200 pt-4">
                        <span className="block text-xs text-slate-500">In the news, {story.date.label}</span>
                        <span className="mt-1 block font-semibold text-primary group-hover:underline">{story.title}</span>
                      </span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-orange-50 p-5 text-sm leading-relaxed text-slate-700">
            <HiMapPin className="mt-0.5 size-5 shrink-0 text-secondary" aria-hidden />
            <span>
              <strong className="text-blue-950">To join SCSN or the ACS chapter,</strong> see the Staff Advisor at the
              Department of Chemistry General Office.
            </span>
          </p>
        </section>

        <section aria-labelledby="projects-heading" className="pt-16">
          <h2 id="projects-heading" className={`${HEADING} border-b border-slate-200 pb-3`}>
            Student research
          </h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 leading-normal shadow-sm lg:col-span-2">
              <h3 className="text-xl font-bold text-blue-950">Undergraduate projects</h3>
              <p className="mt-2 text-slate-600">
                {projects.length} final-year projects. Search them by topic or supervisor when choosing your own.
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {sessions.map((session) => (
                  <li key={session}>
                    <Link
                      href={`${PROJECTS_PATH}?session=${encodeURIComponent(session)}`}
                      className="block rounded-xl border border-slate-200 px-4 py-3 transition hover:border-primary hover:bg-blue-50"
                    >
                      <span className="block font-bold text-blue-950">{session}</span>
                      <span className="text-sm text-slate-600">
                        {projects.filter((p) => p.session === session).length} projects
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={PROJECTS_PATH}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Search all projects <HiArrowRight aria-hidden />
              </Link>
            </div>
            <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 leading-normal shadow-sm">
              <h3 className="text-xl font-bold text-blue-950">Postgraduate theses</h3>
              <p className="mt-2 text-slate-600">M.Sc. dissertations and Ph.D. theses, with their supervisors.</p>
              <Link
                href={THESES_PATH}
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary hover:underline"
              >
                Browse theses <HiArrowRight aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <NewsRow id="latest" title="Latest student news" items={latestNews} />
        <NewsRow id="life" title="Student life" items={STUDENT_LIFE.map(getStory)} />
      </div>

      <ResourcesCta />
    </main>
  );
}

function NewsRow({ id, title, items }: { id: string; title: string; items: ReturnType<typeof toNewsCard>[] }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="pt-16">
      <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
        <h2 id={`${id}-heading`} className={HEADING}>
          {title}
        </h2>
        {id === "latest" && (
          <Link href={NEWS_PATH} className="shrink-0 text-sm font-semibold text-primary hover:underline">
            All news
          </Link>
        )}
      </div>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((news) => (
          <li key={news.slug}>
            <NewsCard news={news} />
          </li>
        ))}
      </ul>
    </section>
  );
}
