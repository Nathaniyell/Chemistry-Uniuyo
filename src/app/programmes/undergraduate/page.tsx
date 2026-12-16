import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import { Breadcrumbs } from "@/components";
import CourseTable from "@/components/Programmes/CourseTable";
import { undergraduateLevels } from "@/lib/undergraduateCourses";
import graduatesPhoto from "@/public/images/convocation/undergraduate-convo8.jpg";

const PATH = "/programmes/undergraduate";

export const metadata: Metadata = {
  title: "B.Sc. Chemistry",
  description:
    "The four-year B.Sc. Chemistry programme at the University of Uyo: how long it takes, UTME and Direct Entry rules, and every course by level and semester.",
  alternates: { canonical: PATH },
};

const DURATION = [
  { label: "You start in", utme: "100 level", directEntry: "Usually 200 level" },
  { label: "Shortest time to finish", utme: "4 sessions", directEntry: "3 sessions" },
  { label: "Longest time allowed", utme: "6 sessions", directEntry: "5 sessions" },
];

const RELATED = [
  { title: "Student handbook", text: "Policies, grading and rules.", href: "/resources#handbook" },
  { title: "Undergraduate projects", text: "Past final-year projects, by topic and supervisor.", href: "/students/projects" },
  { title: "Laboratories", text: "Where practical classes and research take place.", href: "/resources#facilities" },
  { title: "Postgraduate programmes", text: "M.Sc. and Ph.D. study after the B.Sc.", href: "/programmes/postgraduate" },
];

const HEADING = "border-b border-slate-200 pb-3 text-2xl font-bold text-blue-950";

export default function UndergraduatePage() {
  return (
    <main className="min-h-screen pb-20">
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs
              array={[
                { title: "Programmes", href: "/programmes" },
                { title: "Undergraduate", href: PATH },
              ]}
            />
          </div>
          <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">B.Sc. Chemistry</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-blue-100">
                A four-year degree in chemical principles, laboratory technique and practical application, with
                industrial training in the third year and a research project in the fourth.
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
              alt="Chemistry graduates in academic gowns at the 2024 convocation"
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 600px"
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section aria-labelledby="duration-heading" className="pt-12">
          <h2 id="duration-heading" className={HEADING}>
            How long it takes
          </h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-5 lg:gap-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-4 lg:col-span-3">
              <table className="w-full text-left leading-normal">
                <thead>
                  <tr className="text-sm text-slate-600 [&>*]:px-3 [&>*]:py-3">
                    <td />
                    <th scope="col" className="font-semibold">
                      UTME
                    </th>
                    <th scope="col" className="font-semibold">
                      Direct Entry
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DURATION.map((row) => (
                    <tr key={row.label} className="border-t border-slate-200 [&>*]:px-3 [&>*]:py-4">
                      <th scope="row" className="text-sm font-medium text-slate-600">
                        {row.label}
                      </th>
                      <td className="font-bold text-blue-950">{row.utme}</td>
                      <td className="font-bold text-blue-950">{row.directEntry}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="space-y-4 leading-relaxed text-slate-700 lg:col-span-2 lg:self-center">
              <p>
                <strong className="text-blue-950">Finish in time.</strong> A student who has not met all the
                requirements within the longest time allowed leaves without a degree.
              </p>
              <p>
                <strong className="text-blue-950">Direct Entry students</strong> may also have to take the 100 level GST
                courses, unless they have already passed them at an institution of similar standing.
              </p>
            </div>
          </div>
        </section>

        <section id="courses" aria-labelledby="courses-heading" className="scroll-mt-28 pt-16">
          <h2 id="courses-heading" className={HEADING}>
            Courses
          </h2>
          <nav aria-label="Jump to a level" className="mt-6 flex flex-wrap gap-2">
            {undergraduateLevels.map(({ level }) => (
              <a
                key={level}
                href={`#level-${level}`}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold leading-normal text-blue-950 transition hover:border-primary hover:text-primary"
              >
                {level} level
              </a>
            ))}
          </nav>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">
            &ldquo;Needs&rdquo; lists the courses to pass first. Electives are not counted in the unit
            totals.
          </p>

          {undergraduateLevels.map(({ level, firstSemester, secondSemester }) => (
            <section key={level} id={`level-${level}`} aria-labelledby={`level-${level}-heading`} className="scroll-mt-28 pt-10">
              <h3 id={`level-${level}-heading`} className="text-xl font-bold text-blue-950">
                {level} level
              </h3>
              <div className="mt-4 grid items-start gap-6 lg:grid-cols-2">
                <CourseTable title="First semester" courses={firstSemester} />
                <CourseTable title="Second semester" courses={secondSemester} />
              </div>
            </section>
          ))}
        </section>

        <section aria-labelledby="related-heading" className="pt-16">
          <h2 id="related-heading" className={HEADING}>
            Useful for B.Sc. students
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
