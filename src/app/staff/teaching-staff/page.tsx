import { Breadcrumbs } from "@/components";
import StaffDirectory from "@/components/staff/StaffDirectory";
import { getStaffDirectory } from "@/lib/lecturers";

export default function TeachingStaffPage() {
  const staff = getStaffDirectory();
  const professors = staff.filter((s) => s.rankKey === "professor").length;
  const units = new Set(staff.map((s) => s.unit)).size;

  const stats = [
    { value: staff.length, label: "Academic staff" },
    { value: professors, label: "Professors" },
    { value: units, label: "Research units" },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-secondary/20 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8 lg:pb-20">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs array={[{ title: "Teaching Staff", href: "/staff/teaching-staff" }]} />
          </div>
          <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-orange-300">Department of Chemistry</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">Teaching Staff</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            Meet the academics who teach, supervise and lead research across organic, inorganic, analytical,
            physical, environmental and industrial chemistry.
          </p>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/15 backdrop-blur">
                <dt className="text-xs leading-snug text-blue-200 sm:text-sm">{stat.label}</dt>
                <dd className="text-2xl font-bold leading-tight sm:text-3xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <StaffDirectory staff={staff} />
    </>
  );
}
