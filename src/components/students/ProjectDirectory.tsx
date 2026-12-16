"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import FilterBar, { NoResults, ResultCount, countOptions } from "@/components/Research/FilterBar";
import { matchesQuery, useUrlFilters } from "@/components/Research/useUrlFilters";
import type { StudentProject } from "@/lib/studentProjects";

const FILTERS = ["search", "session", "supervisor"] as const;
const PAGE_SIZE = 30;

export default function ProjectDirectory({ projects }: { projects: StudentProject[] }) {
  const [filters, setFilters] = useUrlFilters(FILTERS);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const change = (changes: Partial<typeof filters>) => {
    setFilters(changes);
    setLimit(PAGE_SIZE);
  };
  const reset = () => change({ search: "", session: "", supervisor: "" });

  const sessionOptions = useMemo(() => countOptions(projects, (p) => [p.session]).reverse(), [projects]);
  const supervisorOptions = useMemo(() => countOptions(projects, (p) => [p.supervisor.name]), [projects]);

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (!filters.session || p.session === filters.session) &&
          (!filters.supervisor || p.supervisor.name === filters.supervisor) &&
          matchesQuery([p.title, p.author, p.regNumber, p.supervisor.name, p.session].join(" "), filters.search)
      ),
    [projects, filters]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <FilterBar
        query={filters.search}
        placeholder="Search by topic, name or reg. number"
        onQueryChange={(search) => change({ search })}
        selects={[
          {
            label: "Session",
            value: filters.session,
            allLabel: "All sessions",
            options: sessionOptions,
            onChange: (session) => change({ session }),
          },
          {
            label: "Supervisor",
            value: filters.supervisor,
            allLabel: "All supervisors",
            options: supervisorOptions,
            onChange: (supervisor) => change({ supervisor }),
          },
        ]}
      />
      <ResultCount shown={filtered.length} total={projects.length} noun="projects" onReset={reset} />

      {filtered.length === 0 ? (
        <NoResults message="No projects match your search" onReset={reset} />
      ) : (
        <ul className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white leading-normal shadow-sm">
          {filtered.slice(0, limit).map((project) => (
            <li key={project.id} className="p-5 sm:px-6 lg:grid lg:grid-cols-[1fr_20rem] lg:gap-10">
              <div>
                <h2 className="font-bold leading-snug text-blue-950">{project.title}</h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  {project.author} <span className="whitespace-nowrap text-slate-500">({project.regNumber})</span>
                </p>
              </div>
              <div className="mt-3 text-sm text-slate-600 lg:mt-0">
                <p>
                  Supervisor:{" "}
                  {project.supervisor.href ? (
                    <Link href={project.supervisor.href} className="font-semibold text-primary hover:underline">
                      {project.supervisor.name}
                    </Link>
                  ) : (
                    <span className="font-semibold text-slate-800">{project.supervisor.name}</span>
                  )}
                </p>
                <p className="mt-1">{project.session} session</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {filtered.length > limit && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE_SIZE)}
            className="rounded-full border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
          >
            Show more projects
          </button>
          <p className="mt-3 text-sm text-slate-500">
            {limit} of {filtered.length} shown
          </p>
        </div>
      )}
    </div>
  );
}
