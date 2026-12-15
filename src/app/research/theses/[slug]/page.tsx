import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";
import { Breadcrumbs } from "@/components";
import CopyCitation from "@/components/Research/CopyCitation";
import ThesisCard from "@/components/Research/ThesisCard";
import { getNewsHref, SITE_URL } from "@/lib/newsPaths";
import { getRelatedTheses, getTheses, getThesisBySlug, getThesisCitation } from "@/lib/research";
import { RESEARCH_PATH, THESES_PATH } from "@/lib/researchPaths";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getTheses().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const thesis = getThesisBySlug(params.slug);
  if (!thesis) return { title: "Thesis not found" };

  const description = thesis.abstract
    ? `${thesis.abstract.slice(0, 155).replace(/\s+\S*$/, "")}…`
    : `${thesis.kind} by ${thesis.author}, Department of Chemistry, University of Uyo, ${thesis.year}.`;
  return {
    title: thesis.title,
    description,
    authors: [{ name: thesis.author }],
    alternates: { canonical: thesis.href },
    openGraph: { type: "article", title: thesis.title, description, authors: [thesis.author] },
    // Google Scholar reads these tags.
    other: {
      citation_title: thesis.title,
      citation_author: thesis.author,
      citation_publication_date: thesis.date.replace(/-/g, "/"),
      citation_dissertation_institution: "University of Uyo",
    },
  };
}

export default function ThesisPage({ params }: Props) {
  const thesis = getThesisBySlug(params.slug);
  if (!thesis) notFound();

  const citation = getThesisCitation(thesis);
  const related = getRelatedTheses(thesis);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Thesis",
    name: thesis.title,
    author: { "@type": "Person", name: thesis.author },
    inSupportOf: thesis.degree,
    datePublished: thesis.date,
    about: thesis.field,
    abstract: thesis.abstract,
    url: `${SITE_URL}${thesis.href}`,
    sourceOrganization: { "@type": "CollegeOrUniversity", name: "University of Uyo" },
  };

  return (
    <main className="min-h-screen pb-20 leading-normal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="bg-blue-900 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs
              array={[
                { title: "Research", href: RESEARCH_PATH },
                { title: "Theses", href: THESES_PATH },
                { title: thesis.author, href: thesis.href },
              ]}
            />
          </div>
          <p className="mt-4 font-semibold text-orange-300">
            {thesis.kind} in {thesis.field}
          </p>
          <h1 className="mt-2 max-w-4xl text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl lg:leading-tight">
            {thesis.title}
          </h1>
          <p className="mt-5 text-lg text-blue-100">{thesis.author}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 sm:px-6 lg:grid-cols-[1fr_20rem] lg:gap-14 lg:px-8">
        <div className="min-w-0">
          <section aria-labelledby="abstract-heading">
            <h2 id="abstract-heading" className="text-2xl font-bold text-blue-950">
              Abstract
            </h2>
            {thesis.abstract ? (
              <p className="mt-4 text-[17px] leading-relaxed text-slate-700">{thesis.abstract}</p>
            ) : (
              <p className="mt-4 leading-relaxed text-slate-600">
                The abstract has not been added yet.
              </p>
            )}
            {thesis.newsTitle && (
              <Link
                href={getNewsHref({ title: thesis.newsTitle })}
                className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
              >
                Read the news story <HiArrowRight aria-hidden />
              </Link>
            )}
          </section>

          <section aria-labelledby="cite-heading" className="mt-10 rounded-2xl bg-slate-50 p-6">
            <h2 id="cite-heading" className="text-lg font-bold text-blue-950">
              Cite this work
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              {citation.before}
              <cite>{citation.title}</cite>
              {citation.after}
            </p>
            <CopyCitation text={`${citation.before}${citation.title}${citation.after}`} />
          </section>
        </div>

        <aside>
          <dl className="space-y-5 rounded-2xl border border-slate-200 p-6">
            {thesis.supervisors.length > 0 && (
              <Detail label={thesis.supervisors.length > 1 ? "Supervisors" : "Supervisor"}>
                {thesis.supervisors.map((s) => (
                  <span key={s.name} className="block">
                    {s.href ? (
                      <Link href={s.href} className="font-medium text-primary hover:underline">
                        {s.name}
                      </Link>
                    ) : (
                      s.name
                    )}
                  </span>
                ))}
              </Detail>
            )}
            <Detail label="Degree">{thesis.degree}</Detail>
            <Detail label="Field">{thesis.field}</Detail>
            <Detail label={thesis.dateType === "examined" ? "Oral examination" : "Date"}>
              <time dateTime={thesis.date}>{thesis.dateLabel}</time>
            </Detail>
          </dl>
          <Link
            href={THESES_PATH}
            className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            <HiArrowLeft aria-hidden /> All theses
          </Link>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="related-heading" className="border-b border-slate-200 pb-3 text-2xl font-bold text-blue-950">
            More in {thesis.field.toLowerCase()}
          </h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <li key={t.slug}>
                <ThesisCard thesis={t} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-slate-500">{label}</dt>
      <dd className="mt-1 text-slate-800">{children}</dd>
    </div>
  );
}
