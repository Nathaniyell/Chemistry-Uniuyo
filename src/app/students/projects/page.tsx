import type { Metadata } from "next";
import { Breadcrumbs } from "@/components";
import ProjectDirectory from "@/components/students/ProjectDirectory";
import { PROJECTS_PATH, STUDENTS_PATH, getStudentProjects } from "@/lib/studentProjects";

export const metadata: Metadata = {
  title: "Undergraduate Projects",
  description: "Final-year chemistry projects at the University of Uyo, searchable by topic, session and supervisor.",
  alternates: { canonical: PROJECTS_PATH },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pb-20">
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs
              array={[
                { title: "Students", href: STUDENTS_PATH },
                { title: "Projects", href: PROJECTS_PATH },
              ]}
            />
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Undergraduate Projects</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            Final-year research by B.Sc. Chemistry students, with the staff who supervised it.
          </p>
        </div>
      </section>
      <ProjectDirectory projects={getStudentProjects()} />
    </main>
  );
}
