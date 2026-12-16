import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiCheck } from "react-icons/hi2";
import { Breadcrumbs } from "@/components";
import PostgraduateCourses from "@/components/Programmes/PostgraduateCourses";
import { postgraduateCourseLists, postgraduateFields } from "@/lib/postgraduateCourses";
import { RESEARCH_PATH, THESES_PATH } from "@/lib/researchPaths";
import { TEACHING_STAFF_PATH } from "@/lib/staffPaths";
import graduatesPhoto from "@/public/images/convocation/phd1.jpg";

const PATH = "/programmes/postgraduate";

export const metadata: Metadata = {
  title: "M.Sc. and Ph.D. Chemistry",
  description:
    "M.Sc. and Ph.D. programmes in the Department of Chemistry, University of Uyo: entry requirements, how each degree works, and courses for seven specialisations.",
  alternates: { canonical: PATH },
};

const SCHOOL_CREDITS =
  "Five credit passes at School Certificate level, including Chemistry, Physics, English Language and Mathematics.";

// The department has only supplied written rules for the Ph.D. The M.Sc. card holds what the course list supports.
const DEGREES = [
  {
    name: "M.Sc. Chemistry",
    facts: [
      { label: "To apply", items: ["A B.Sc. from the University of Uyo or another recognised university.", SCHOOL_CREDITS] },
      { label: "Courses", items: ["Two semesters of courses in your specialisation."] },
      { label: "Research", items: ["A 6-unit dissertation and a 3-unit seminar."] },
      { label: "Time", items: ["Ask the department for the current minimum and maximum."] },
    ],
  },
  {
    name: "Ph.D. Chemistry",
    facts: [
      {
        label: "To apply",
        items: [
          "An M.Sc. in the same area of study, passed at B or above, from the University of Uyo or another recognised university.",
          SCHOOL_CREDITS,
        ],
      },
      {
        label: "Courses",
        items: ["Pass every course at B or above. Your M.Sc. results and transcript guide which courses you take."],
      },
      {
        label: "Research",
        items: [
          "Pass a comprehensive examination before registering for the thesis: one general paper and two in your specialisation.",
          "Give two seminars, one of them on your research project.",
          "Write a 12-unit thesis, examined by a panel of internal and external examiners.",
        ],
      },
      { label: "Time", items: ["6 to 8 semesters, full time."] },
    ],
  },
];

const AIMS = [
  "Use advanced, up-to-date methods to carry out research in your area.",
  "Identify, analyse and control waste in the environment.",
  "Turn local raw materials and waste into inputs for industry.",
  "Make new industrial and commercial products from local feedstock.",
  "Use natural resources and solid minerals to make useful materials.",
  "Teach, or work in research institutions and industry.",
];

const RELATED = [
  { title: "Past theses", text: "M.Sc. and Ph.D. research, with abstracts.", href: THESES_PATH },
  { title: "Find a supervisor", text: "Academic staff and their research areas.", href: TEACHING_STAFF_PATH },
  { title: "Staff publications", text: "What the department is working on.", href: RESEARCH_PATH },
  { title: "Laboratories", text: "Equipment for your research.", href: "/resources#facilities" },
];

const HEADING = "border-b border-slate-200 pb-3 text-2xl font-bold text-blue-950";

export default function PostgraduatePage() {
  return (
    <main className="min-h-screen pb-20">
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs
              array={[
                { title: "Programmes", href: "/programmes" },
                { title: "Postgraduate", href: PATH },
              ]}
            />
          </div>
          <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">M.Sc. and Ph.D. Chemistry</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-blue-100">
                Advanced courses and supervised research in {postgraduateFields.length} specialisations, for careers in
                industry, research and university teaching.
              </p>
              <a
                href="#courses"
                className="mt-8 inline-block rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
              >
                See the courses
              </a>
            </div>
            <Image
              src={graduatesPhoto}
              alt="Two Ph.D. graduates in red gowns with a member of staff at the 2024 convocation"
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 600px"
              className="aspect-[16/9] w-full rounded-2xl object-cover object-[50%_70%]"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section aria-labelledby="degrees-heading" className="pt-12">
          <h2 id="degrees-heading" className={HEADING}>
            The two degrees
          </h2>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
            {DEGREES.map((degree) => (
              <article key={degree.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-blue-950">{degree.name}</h3>
                <dl className="mt-4 divide-y divide-slate-200 leading-relaxed">
                  {degree.facts.map((fact) => (
                    <div key={fact.label} className="py-4 last:pb-0 sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
                      <dt className="font-semibold text-blue-950">{fact.label}</dt>
                      <dd className="mt-1 space-y-2 text-slate-700 sm:mt-0">
                        {fact.items.map((item) => (
                          <p key={item}>{item}</p>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="aims-heading" className="pt-16">
          <h2 id="aims-heading" className={HEADING}>
            What you will learn to do
          </h2>
          <ul className="mt-6 grid gap-x-12 gap-y-4 leading-relaxed text-slate-700 md:grid-cols-2">
            {AIMS.map((aim) => (
              <li key={aim} className="flex items-start gap-3">
                <HiCheck className="mt-1 size-5 shrink-0 text-secondary" aria-hidden />
                {aim}
              </li>
            ))}
          </ul>
        </section>

        <section id="courses" aria-labelledby="courses-heading" className="scroll-mt-28 pt-16">
          <h2 id="courses-heading" className={HEADING}>
            Courses
          </h2>
          <PostgraduateCourses lists={postgraduateCourseLists} fields={postgraduateFields} />
        </section>

        <section aria-labelledby="related-heading" className="pt-16">
          <h2 id="related-heading" className={HEADING}>
            Before you apply
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 leading-normal shadow-sm transition hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                >
                  <span className="flex items-center justify-between gap-3 font-bold text-blue-950 group-hover:text-primary">
                    {item.title} <HiArrowRight className="shrink-0 text-primary" aria-hidden />
                  </span>
                  <span className="mt-1 text-sm text-slate-600">{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
