import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import { Breadcrumbs } from "@/components";
import ResourcesCta from "@/components/ResourcesCta";
import { postgraduateFields } from "@/lib/postgraduateCourses";
import bscPhoto from "@/public/images/convocation/undergraduate-convo8.jpg";
import phdPhoto from "@/public/images/convocation/phd1.jpg";

const PATH = "/programmes";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Study chemistry at the University of Uyo: the four-year B.Sc., and M.Sc. and Ph.D. degrees in seven specialisations.",
  alternates: { canonical: PATH },
};

type Programme = {
  level: string;
  title: string;
  text: string;
  href: string;
  image: StaticImageData;
  alt: string;
  imageClassName?: string;
  facts: { label: string; value: string }[];
};

const PROGRAMMES: Programme[] = [
  {
    level: "Undergraduate",
    title: "B.Sc. Chemistry",
    text: "A grounding in chemical principles, laboratory technique and practical application.",
    href: "/programmes/undergraduate",
    image: bscPhoto,
    alt: "Chemistry graduates in academic gowns at the 2024 convocation",
    facts: [
      { label: "Length", value: "4 years, or 3 by Direct Entry" },
      { label: "Training", value: "SIWES industrial placement in third year" },
      { label: "Research", value: "Final-year project" },
    ],
  },
  {
    level: "Postgraduate",
    title: "M.Sc. and Ph.D. Chemistry",
    text: "Advanced courses and supervised research for careers in industry, research and teaching.",
    href: "/programmes/postgraduate",
    image: phdPhoto,
    alt: "Two Ph.D. graduates in red gowns with a member of staff at the 2024 convocation",
    imageClassName: "object-[50%_70%]",
    facts: [
      { label: "To apply", value: "A B.Sc. for the M.Sc., or an M.Sc. for the Ph.D." },
      {
        label: "Fields",
        value: postgraduateFields.map((field) => field.replace(" Chemistry", "")).join(", "),
      },
      { label: "Research", value: "Dissertation (M.Sc.) or thesis (Ph.D.)" },
    ],
  },
];

export default function ProgrammesPage() {
  return (
    <main className="min-h-screen">
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs array={[{ title: "Programmes", href: PATH }]} />
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Programmes</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            Study chemistry from your first degree to a doctorate. Choose a programme to see its entry rules, length
            and courses.
          </p>
        </div>
      </section>

      <ul className="mx-auto grid max-w-7xl gap-6 px-4 pt-12 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        {PROGRAMMES.map((programme) => (
          <li key={programme.href}>
            <Link
              href={programme.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white leading-normal shadow-sm transition hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
            >
              <Image
                src={programme.image}
                alt={programme.alt}
                priority
                placeholder="blur"
                sizes="(max-width: 1024px) 100vw, 620px"
                className={`aspect-[16/9] w-full object-cover ${programme.imageClassName ?? ""}`}
              />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-sm font-semibold text-orange-700">{programme.level}</p>
                <h2 className="mt-1 text-2xl font-bold text-blue-950 group-hover:text-primary">{programme.title}</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{programme.text}</p>
                <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 text-sm">
                  {programme.facts.map((fact) => (
                    <div key={fact.label} className="grid grid-cols-[5rem_1fr] gap-4 py-3">
                      <dt className="text-slate-600">{fact.label}</dt>
                      <dd className="font-semibold text-blue-950">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                  Entry rules and courses
                  <HiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <ResourcesCta />
    </main>
  );
}
