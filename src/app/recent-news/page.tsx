import type { Metadata } from "next";
import { Breadcrumbs } from "@/components";
import NewsDirectory from "@/components/News/NewsDirectory";
import { getNewsCards } from "@/lib/news";

export const metadata: Metadata = {
  title: "News and Events",
  description:
    "The latest news, announcements, achievements and events from the Department of Chemistry, University of Uyo.",
  alternates: { canonical: "/recent-news" },
};

export default function NewsPage() {
  const news = getNewsCards();

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-secondary/20 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs array={[{ title: "News", href: "/recent-news" }]} />
          </div>
          <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-orange-300">Department of Chemistry</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">News and Events</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            Achievements, announcements and events from across the department: defences, awards, visits, notices
            and student life.
          </p>
        </div>
      </section>

      <NewsDirectory news={news} />
    </main>
  );
}
