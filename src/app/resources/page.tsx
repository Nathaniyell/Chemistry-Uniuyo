import type { Metadata } from "next";
import Link from "next/link";
import { HiArrowRight, HiBookOpen, HiCheck, HiComputerDesktop } from "react-icons/hi2";
import { Breadcrumbs } from "@/components";
import FacilityGallery from "@/components/resources/FacilityGallery";
import { facilities } from "@/lib/resources";
import { getNewsHref } from "@/lib/newsPaths";

export const metadata: Metadata = {
  title: "Resources and Facilities",
  description:
    "See the laboratories, GC-MS and equipment rooms of the Department of Chemistry, University of Uyo, and find out how to get the student handbook.",
  alternates: { canonical: "/resources" },
};

const COMMISSIONING_STORY = getNewsHref({
  title: "University of Uyo Commissions Landmark Chemistry Research Laboratory",
});

const HANDBOOK_CONTENTS = [
  "Department policies and procedures",
  "Academic programmes and course descriptions",
  "Admission requirements",
  "Faculty and staff information",
  "The department's grading system",
  "Guidelines and rules for students",
];

const RELATED = [
  { title: "Undergraduate courses", href: "/programmes/undergraduate" },
  { title: "Postgraduate programmes", href: "/programmes/postgraduate" },
  { title: "Staff publications", href: "/research" },
  { title: "Theses and dissertations", href: "/research/theses" },
  { title: "News and notices", href: "/recent-news" },
];

export default function ResourcesPage() {
  const [lead, ...others] = facilities;

  return (
    <main className="min-h-screen pb-20">
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs array={[{ title: "Resources", href: "/resources" }]} />
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Resources and Facilities</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            The laboratories and instruments our students and researchers work with, and the guides that support
            their studies.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section id="facilities" aria-labelledby="facilities-heading" className="scroll-mt-28 pt-12">
          <h2 id="facilities-heading" className="border-b border-slate-200 pb-3 text-2xl font-bold text-blue-950">
            Laboratories and equipment
          </h2>

          <article id={lead.id} className="mt-8 grid scroll-mt-28 gap-6 lg:grid-cols-5 lg:items-center lg:gap-12">
            <div className="min-w-0 lg:col-span-3">
              <FacilityGallery photos={lead.images} name={lead.name} priority />
            </div>
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold leading-tight text-blue-950 lg:text-3xl">{lead.name}</h3>
              <p className="mt-4 leading-relaxed text-slate-600">{lead.description}</p>
              <Link
                href={COMMISSIONING_STORY}
                className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
              >
                Read about the commissioning <HiArrowRight aria-hidden />
              </Link>
            </div>
          </article>

          <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {others.map((facility, i) => (
              <article
                key={facility.id}
                id={facility.id}
                className={
                  // An odd card out would leave a hole in the two-column grid, so the last one spans it.
                  others.length % 2 === 1 && i === others.length - 1
                    ? "min-w-0 scroll-mt-28 md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-8"
                    : "min-w-0 scroll-mt-28"
                }
              >
                <div className="min-w-0">
                  <FacilityGallery photos={facility.images} name={facility.name} />
                </div>
                <div className="mt-3 md:mt-4">
                  <h3 className="text-xl font-bold text-blue-950">{facility.name}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{facility.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="study-heading" className="pt-16">
          <h2 id="study-heading" className="border-b border-slate-200 pb-3 text-2xl font-bold text-blue-950">
            Study resources
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <article
              id="handbook"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:col-span-2"
            >
              <HiBookOpen className="size-8 text-secondary" aria-hidden />
              <h3 className="mt-4 text-xl font-bold text-blue-950">Student handbook</h3>
              <p className="mt-2 leading-relaxed text-slate-600">
                The departmental handbook is the main reference for your time in the department. It covers:
              </p>
              <ul className="mt-5 grid gap-3 text-slate-700 sm:grid-cols-2">
                {HANDBOOK_CONTENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <HiCheck className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-lg bg-blue-50 p-4 font-medium text-blue-950">
                To get a copy, visit the departmental office.
              </p>
            </article>

            <div className="flex flex-col gap-6">
              <article
                id="e-resources"
                className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <HiComputerDesktop className="size-8 text-secondary" aria-hidden />
                <h3 className="mt-4 text-xl font-bold text-blue-950">E-resources</h3>
                <p className="mt-2 leading-relaxed text-slate-600">
                  Current e-resources for study and research are available through the university library.
                </p>
              </article>

              <nav aria-labelledby="related-heading" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 id="related-heading" className="text-xl font-bold text-blue-950">
                  Elsewhere on this site
                </h3>
                <ul className="mt-3 divide-y divide-slate-100">
                  {RELATED.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex items-center justify-between gap-3 py-2.5 font-medium text-primary hover:underline"
                      >
                        {link.title} <HiArrowRight className="shrink-0" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
