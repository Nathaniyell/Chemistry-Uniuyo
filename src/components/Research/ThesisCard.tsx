import Link from "next/link";
import clsx from "clsx";
import { HiArrowRight } from "react-icons/hi2";
import { getUnitStyle } from "@/components/staff/unitStyles";
import type { Thesis } from "@/lib/research";

/** Used on the theses list, under "related theses", and on the homepage. */
export default function ThesisCard({ thesis }: { thesis: Thesis }) {
  return (
    <Link
      href={thesis.href}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 leading-normal shadow-sm transition hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-blue-900 px-2.5 py-0.5 font-semibold text-white">{thesis.degree}</span>
        <FieldBadge field={thesis.field} />
        <span className="text-slate-500">{thesis.dateLabel}</span>
      </div>
      <h3 className="mt-4 line-clamp-4 font-bold leading-snug text-blue-950 transition-colors group-hover:text-primary">
        {thesis.title}
      </h3>
      {thesis.abstract && (
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{thesis.abstract}</p>
      )}
      <dl className="mt-auto space-y-1 pt-5 text-sm text-slate-600">
        <div>
          <dt className="inline font-semibold text-slate-800">Author: </dt>
          <dd className="inline">{thesis.author}</dd>
        </div>
        {thesis.supervisors.length > 0 && (
          <div>
            <dt className="inline font-semibold text-slate-800">
              {thesis.supervisors.length > 1 ? "Supervisors: " : "Supervisor: "}
            </dt>
            <dd className="inline">{thesis.supervisors.map((s) => s.name).join(", ")}</dd>
          </div>
        )}
      </dl>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        {thesis.abstract ? "Read the abstract" : "View details"}
        <HiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

export function FieldBadge({ field }: { field: string }) {
  return (
    <span className={clsx("rounded-full px-2.5 py-0.5 font-semibold ring-1 ring-inset", getUnitStyle(field).badge)}>
      {field.replace(" Chemistry", "")}
    </span>
  );
}
