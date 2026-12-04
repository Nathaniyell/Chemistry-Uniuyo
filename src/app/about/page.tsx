import Image from "next/image";
import Link from "next/link";
import ResourcesCta from "@/components/ResourcesCta";
import { HiArrowRight } from "react-icons/hi2";
import { Breadcrumbs } from "@/components";
import { HOD_WELCOME } from "@/lib/department";
import { getDisplayName, getHeadOfDepartment, getLecturerHref, getProfileImage } from "@/lib/lecturers";
import { pastHODs } from "@/lib/pastHOD";
import groupStaff from "@/public/images/chemistry_lab/group-staff.jpg";

const SECTIONS = [
  { id: "welcome", label: "Welcome" },
  { id: "history", label: "History" },
  { id: "philosophy", label: "Philosophy" },
  { id: "leadership", label: "Heads of Department" },
];

const MILESTONES = [
  {
    year: "1983",
    text: "Founded as the Department of Pure and Applied Chemistry in the then University of Cross River State, Uyo. It later grew into the Department of Chemistry and Biochemistry.",
  },
  {
    year: "2001",
    text: "Biochemistry was demerged and elevated to a substantive department, forming the nucleus of the Faculty of Basic Medical Sciences.",
  },
  {
    year: "2002",
    text: "Senate abolished the dual programmes. The department now awards the B.Sc. in Chemistry, and M.Sc. and Ph.D. degrees at postgraduate level.",
  },
  {
    year: "2013",
    text: "On 14 August, the department relocated from the Town Campus to the Faculty of Science Building on the Permanent Campus, Use Offot.",
  },
];

const UNITS = [
  "Analytical Chemistry",
  "Environmental Chemistry",
  "Industrial / Polymer Chemistry",
  "Inorganic Chemistry",
  "Organic Chemistry",
  "Physical Chemistry",
];

const OBJECTIVES = [
  "Stimulating sustained interest and enthusiasm in chemistry and its applications.",
  "Building a culture of continuous enquiry.",
  "Providing a broad and balanced base of chemical knowledge and practical skills.",
  "Developing a range of skills, applied in chemical and non-chemical areas, that give confidence for employment.",
  "Providing a solid base of chemical knowledge and skills required for postgraduate study and research.",
  "Inculcating an appreciation of chemistry in all human endeavours.",
];

export default function AboutPage() {
  const hod = getHeadOfDepartment();
  const heads = [...pastHODs].reverse(); // most recent first

  return (
    <main className="bg-white leading-normal">
      {/* ---------------- Hero ---------------- */}
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs array={[{ title: "About", href: "/about" }]} />
          </div>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">Since 1983</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">About the Department</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            Four decades of teaching and research in chemistry at the University of Uyo, from the Department of Pure
            and Applied Chemistry to today&apos;s six research units.
          </p>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20 transition hover:bg-white hover:text-blue-900"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ---------------- Welcome ---------------- */}
      {hod && (
        <section id="welcome" className="scroll-mt-24 py-20">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 md:grid-cols-[300px_1fr] lg:gap-16 lg:px-8">
            <Link href={getLecturerHref(hod)} className="group relative mx-auto block w-64 md:w-full">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src={getProfileImage(hod)}
                  alt={`Portrait of ${hod.title} ${getDisplayName(hod)}`}
                  fill
                  priority
                  placeholder="blur"
                  sizes="(max-width: 768px) 256px, 300px"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 text-center font-bold text-blue-950 group-hover:text-primary">
                {hod.title} {getDisplayName(hod)}
              </p>
              <p className="text-center text-sm text-slate-500">Head, Department of Chemistry</p>
            </Link>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Welcome note</p>
              <h2 className="mt-2 text-3xl font-bold text-blue-950 md:text-4xl">From the Head of Department</h2>
              <div className="mt-6 flex flex-col gap-5 border-l-4 border-primary pl-6 text-lg leading-relaxed text-slate-700">
                {HOD_WELCOME.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <Link
                href={getLecturerHref(hod)}
                className="mt-6 inline-flex items-center gap-1.5 pl-7 text-sm font-semibold text-primary hover:underline"
              >
                View profile <HiArrowRight aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ---------------- History ---------------- */}
      <section id="history" className="scroll-mt-24 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Our story</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950 md:text-4xl">History</h2>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <ol className="relative flex flex-col gap-8 border-l-2 border-blue-200 pl-8">
              {MILESTONES.map((m) => (
                <li key={m.year} className="relative">
                  <span
                    className="absolute -left-[41px] top-1 size-4 rounded-full border-[3px] border-slate-50 bg-primary ring-2 ring-primary/30"
                    aria-hidden
                  />
                  <p className="text-2xl font-bold text-primary">{m.year}</p>
                  <p className="mt-1 leading-relaxed text-slate-700">{m.text}</p>
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-6">
              <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-lg">
                <Image
                  src={groupStaff}
                  alt="Staff of the Department of Chemistry"
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-blue-950">Our six units</h3>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {UNITS.map((u) => (
                    <li key={u} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className="size-1.5 shrink-0 rounded-full bg-secondary" aria-hidden />
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Philosophy ---------------- */}
      <section id="philosophy" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">What guides us</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950 md:text-4xl">Philosophy and objectives</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-700">
            Chemistry is central to all other science disciplines and technology. Our degree programmes foster an
            appreciation of this centrality to human well-being, its links with other sciences and with industry, and
            build skills that give graduates confidence for employment and entrepreneurship. The programme aims at:
          </p>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OBJECTIVES.map((o, i) => (
              <li key={o} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="grid size-9 place-items-center rounded-full bg-blue-50 text-sm font-bold text-primary ring-1 ring-inset ring-blue-100">
                  {i + 1}
                </span>
                <p className="mt-4 leading-relaxed text-slate-700">{o}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- Heads of Department ---------------- */}
      <section id="leadership" className="scroll-mt-24 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Leadership</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950 md:text-4xl">Past and present Heads of Department</h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-slate-700">
            The {pastHODs.length} people who have led the department since 1983 have shaped its direction and growth,
            fostering a culture of excellence in teaching, research and community service.
          </p>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {heads.map((h, i) => {
              const current = /present/i.test(h.year);
              return (
                <li
                  key={h.year}
                  className={
                    current
                      ? "rounded-2xl bg-blue-900 p-5 text-white shadow-lg sm:col-span-2 lg:col-span-3"
                      : "rounded-2xl border border-slate-200 bg-white p-5"
                  }
                >
                  <p className={current ? "text-xs font-semibold uppercase tracking-wider text-orange-300" : "text-xs font-semibold uppercase tracking-wider text-slate-500"}>
                    {current ? `Current · ${h.year}` : h.year}
                  </p>
                  <p className={current ? "mt-1 text-xl font-bold" : "mt-1 font-semibold text-blue-950"}>{h.name}</p>
                  {!current && <span className="sr-only">Head number {heads.length - i}</span>}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <ResourcesCta />
    </main>
  );
}
