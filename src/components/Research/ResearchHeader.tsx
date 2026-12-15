import Link from "next/link";
import clsx from "clsx";
import { Breadcrumbs } from "@/components";
import { RESEARCH_PATH, THESES_PATH } from "@/lib/researchPaths";

type Props = { active: "publications" | "theses"; publicationCount: number; thesisCount: number };

/** The header and tabs shared by /research and /research/theses. */
export default function ResearchHeader({ active, publicationCount, thesisCount }: Props) {
  const tabs = [
    { key: "publications", label: "Staff publications", href: RESEARCH_PATH, count: publicationCount },
    { key: "theses", label: "Theses", href: THESES_PATH, count: thesisCount },
  ];

  return (
    <section className="bg-blue-900 text-white">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
          <Breadcrumbs
            array={[
              { title: "Research", href: RESEARCH_PATH },
              ...(active === "theses" ? [{ title: "Theses", href: THESES_PATH }] : []),
            ]}
          />
        </div>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
          {active === "theses" ? "Theses and Dissertations" : "Staff Publications"}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
          {active === "theses"
            ? "PhD and MSc research carried out in the Department of Chemistry, with the staff who supervised it."
            : "Journal articles and book chapters by the academic staff of the Department of Chemistry."}
        </p>

        <nav aria-label="Research" className="mt-8 flex gap-1">
          {tabs.map((tab) => (
            <Link
              key={tab.key}
              href={tab.href}
              aria-current={tab.key === active ? "page" : undefined}
              className={clsx(
                "rounded-t-xl px-4 py-3 text-sm font-semibold transition sm:px-6 sm:text-base",
                tab.key === active ? "bg-white text-blue-950" : "text-blue-100 hover:bg-blue-800 hover:text-white"
              )}
            >
              {tab.label} <span className={tab.key === active ? "text-slate-500" : "text-blue-200"}>{tab.count}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
