"use client";

import { useMemo, useState } from "react";
import type { StaffPublication } from "@/lib/research";
import FilterBar, { NoResults, ResultCount, countOptions } from "./FilterBar";
import PublicationItem from "./PublicationItem";
import { matchesQuery, useUrlFilters } from "./useUrlFilters";

const FILTERS = ["search", "staff", "year"] as const;
const PAGE_SIZE = 20;

export default function PublicationDirectory({ publications }: { publications: StaffPublication[] }) {
  const [filters, setFilters] = useUrlFilters(FILTERS);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const change = (changes: Partial<typeof filters>) => {
    setFilters(changes);
    setLimit(PAGE_SIZE);
  };
  const reset = () => change({ search: "", staff: "", year: "" });

  const staffOptions = useMemo(
    () => countOptions(publications, (p) => p.staff.map((s) => s.name)),
    [publications]
  );
  const yearOptions = useMemo(() => countOptions(publications, (p) => [p.year]).reverse(), [publications]);

  const filtered = useMemo(
    () =>
      publications.filter(
        (p) =>
          (!filters.staff || p.staff.some((s) => s.name === filters.staff)) &&
          (!filters.year || p.year === filters.year) &&
          matchesQuery([p.title, p.authors, p.source, p.year, ...p.staff.map((s) => s.name)].join(" "), filters.search)
      ),
    [publications, filters]
  );

  const visible = filtered.slice(0, limit);
  const years = Array.from(new Set(visible.map((p) => p.year)));

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <FilterBar
        query={filters.search}
        placeholder="Search by title, author or journal"
        onQueryChange={(search) => change({ search })}
        selects={[
          {
            label: "Staff member",
            value: filters.staff,
            allLabel: "All staff",
            options: staffOptions,
            onChange: (staff) => change({ staff }),
          },
          {
            label: "Year",
            value: filters.year,
            allLabel: "All years",
            options: yearOptions,
            onChange: (year) => change({ year }),
          },
        ]}
      />
      <ResultCount shown={filtered.length} total={publications.length} noun="publications" onReset={reset} />

      {filtered.length === 0 && <NoResults message="No publications match your search" onReset={reset} />}

      {years.map((year) => (
        <section key={year} aria-labelledby={`year-${year}`} className="mt-8 md:grid md:grid-cols-[7rem_1fr]">
          <h2 id={`year-${year}`} className="text-2xl font-bold text-blue-950 md:pt-5">
            {year}
          </h2>
          <ul className="divide-y divide-slate-200 border-t border-slate-200 max-md:mt-3">
            {visible
              .filter((p) => p.year === year)
              .map((p) => (
                <li key={p.id} className="py-5">
                  <PublicationItem publication={p} showStaff />
                </li>
              ))}
          </ul>
        </section>
      ))}

      {filtered.length > limit && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE_SIZE)}
            className="rounded-full border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
          >
            Show more publications
          </button>
          <p className="mt-3 text-sm text-slate-500">
            {visible.length} of {filtered.length} shown
          </p>
        </div>
      )}
    </div>
  );
}
