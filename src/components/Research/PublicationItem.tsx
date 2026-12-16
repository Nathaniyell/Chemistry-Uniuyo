import Link from "next/link";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";
import type { StaffPublication } from "@/lib/research";

type Props = { publication: StaffPublication; showStaff?: boolean };

/** One paper, on the research page and on staff profiles. */
export default function PublicationItem({ publication: p, showStaff = false }: Props) {
  return (
    <article className="max-w-4xl">
      <h3 className="font-bold leading-snug text-blue-950">{p.title}</h3>
      {p.authors && <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.authors}</p>}
      {p.source && <p className="mt-0.5 text-sm italic leading-relaxed text-slate-600">{p.source}</p>}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <a
          href={p.url ?? `https://scholar.google.com/scholar?q=${encodeURIComponent(p.title)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
        >
          {p.url ? "Read the paper" : "Find on Google Scholar"}
          <HiArrowTopRightOnSquare className="size-4" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        {showStaff && p.staff.map((s) => (
          <Link key={s.name} href={s.href ?? "#"} className="text-slate-600 underline-offset-2 hover:text-primary hover:underline">
            {s.name}
          </Link>
        ))}
      </div>
    </article>
  );
}
