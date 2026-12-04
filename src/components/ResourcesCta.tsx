import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";

/** "Explore our resources" banner used at the bottom of the homepage and the About page. */
export default function ResourcesCta() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl bg-blue-900 p-8 text-white md:flex-row md:items-center md:p-12">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold leading-tight md:text-3xl">Explore our resources and facilities</h2>
          <p className="mt-3 text-blue-100">
            Laboratories, instrumentation, handbooks and e-resources available to students and researchers.
          </p>
        </div>
        <Link
          href="/resources"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-900 shadow-lg transition hover:bg-orange-50"
        >
          Take the tour <HiArrowRight aria-hidden />
        </Link>
      </div>
    </section>
  );
}
