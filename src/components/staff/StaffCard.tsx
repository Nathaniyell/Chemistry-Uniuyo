import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { HiArrowRight } from "react-icons/hi2";
import type { StaffCardData } from "@/lib/lecturers";
import placeholder from "@/public/empty-user.jpg";
import { getUnitStyle } from "./unitStyles";

const MAX_AREAS = 3;

export default function StaffCard({ staff }: { staff: StaffCardData }) {
  const unitStyle = getUnitStyle(staff.unit);
  const areas = staff.researchAreas.slice(0, MAX_AREAS);
  const extra = staff.researchAreas.length - areas.length;

  return (
    <Link
      href={staff.href}
      className="group flex h-full flex-row overflow-hidden rounded-2xl sm:flex-col border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
    >
      <div className="relative w-28 shrink-0 overflow-hidden bg-slate-100 sm:aspect-[4/5] sm:w-full">
        <Image
          src={staff.image ?? placeholder}
          alt={`Portrait of ${staff.honorific} ${staff.name}`}
          fill
          placeholder="blur"
          sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4 leading-normal sm:gap-3 sm:p-5">
        <span
          className={clsx(
            "inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
            unitStyle.badge
          )}
        >
          <span className={clsx("size-1.5 rounded-full", unitStyle.dot)} aria-hidden />
          {staff.unit}
        </span>

        <div>
          <h3 className="text-lg font-bold text-blue-950 transition-colors group-hover:text-primary">
            {staff.honorific} {staff.name}
          </h3>
          {staff.rankLabel && <p className="mt-0.5 text-sm text-slate-600">{staff.rankLabel}</p>}
          {staff.position && <p className="mt-1 text-xs font-semibold text-secondary sm:hidden">{staff.position}</p>}
        </div>

        {areas.length > 0 && (
          <ul className="hidden flex-wrap gap-1.5 sm:flex" aria-label="Research areas">
            {areas.map((area) => (
              <li key={area} className="line-clamp-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
                {area}
              </li>
            ))}
            {extra > 0 && <li className="px-1 py-0.5 text-xs text-slate-500">+{extra} more</li>}
          </ul>
        )}

        <span className="mt-auto inline-flex items-center gap-1.5 pt-1 sm:pt-2 text-sm font-semibold text-primary">
          View profile
          <HiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
