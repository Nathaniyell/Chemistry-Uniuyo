import { Breadcrumbs } from "@/components";
import TechnicalStaffCard from "@/components/staff/TechnicalStaffCard";
import { labStaffData, type TechnicalStaffGroup } from "@/lib/labstaffData";

const GROUPS: { key: TechnicalStaffGroup; label: string }[] = [
  { key: "technologists", label: "Technologists" },
  { key: "laboratory", label: "Laboratory staff" },
  { key: "research", label: "Research" },
  { key: "administration", label: "Administration" },
];

export default function TechnicalStaffPage() {
  const current = labStaffData.filter((s) => !s.retired);

  const sections = [
    ...GROUPS.map((g) => ({ ...g, members: current.filter((s) => s.group === g.key) })),
    { key: "retired", label: "Retired", members: labStaffData.filter((s) => s.retired) },
  ].filter((s) => s.members.length > 0);

  return (
    <main className="min-h-screen pb-20">
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs array={[{ title: "Technical Staff", href: "/staff/non-teaching-staff" }]} />
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Technical and Support Staff</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            The technologists, laboratory staff and administrators who keep the department&apos;s laboratories and
            offices running.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {sections.map((section) => (
          <section key={section.key} aria-labelledby={`group-${section.key}`} className="mt-12">
            <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-3">
              <h2 id={`group-${section.key}`} className="text-2xl font-bold text-blue-950">
                {section.label}
              </h2>
              <span className="font-bold text-slate-500">{section.members.length}</span>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {section.members.map((member) => (
                <li key={member.name}>
                  <TechnicalStaffCard staff={member} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
