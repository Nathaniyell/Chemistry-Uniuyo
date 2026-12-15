import Image from "next/image";
import type { TechnicalStaff } from "@/lib/labstaffData";

/** "Mrs. Ubon Effiong" -> "UE" */
const getInitials = (name: string) =>
  name
    .replace(/^(mrs|mr|miss|ms|dr|prof|professor)\.?\s+/i, "")
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join("");

export default function TechnicalStaffCard({ staff }: { staff: TechnicalStaff }) {
  const photo = staff.image[0];

  return (
    <div className="flex h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:flex-col">
      <div className="relative min-h-36 w-28 shrink-0 overflow-hidden bg-slate-100 sm:aspect-[4/5] sm:w-full">
        {photo ? (
          <Image
            src={photo}
            alt={`Portrait of ${staff.name}`}
            fill
            placeholder="blur"
            sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top"
            style={staff.imageScale ? { transform: `scale(${staff.imageScale})` } : undefined}
          />
        ) : (
          <div
            className="absolute inset-0 grid place-items-center bg-blue-100 text-3xl font-bold text-blue-900 sm:text-6xl"
            aria-hidden
          >
            {getInitials(staff.name)}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1 p-4 leading-normal sm:p-5">
        <h3 className="text-lg font-bold text-blue-950">{staff.name}</h3>
        <p className="text-sm font-semibold text-primary">{staff.role}</p>
        {staff.qualifications && (
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{staff.qualifications}</p>
        )}
        {staff.retired && <p className="mt-1 text-sm text-slate-500">Retired {staff.retired}</p>}
      </div>
    </div>
  );
}
