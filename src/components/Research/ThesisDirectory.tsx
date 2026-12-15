"use client";

import { useMemo } from "react";
import type { Thesis } from "@/lib/research";
import FilterBar, { NoResults, ResultCount, countOptions } from "./FilterBar";
import ThesisCard from "./ThesisCard";
import { matchesQuery, useUrlFilters } from "./useUrlFilters";

const FILTERS = ["search", "field", "degree"] as const;

export default function ThesisDirectory({ theses }: { theses: Thesis[] }) {
  const [filters, setFilters] = useUrlFilters(FILTERS);
  const reset = () => setFilters({ search: "", field: "", degree: "" });

  const fieldOptions = useMemo(() => countOptions(theses, (t) => [t.field]), [theses]);
  const degreeOptions = useMemo(() => countOptions(theses, (t) => [t.degree]), [theses]);

  const filtered = useMemo(
    () =>
      theses.filter(
        (t) =>
          (!filters.field || t.field === filters.field) &&
          (!filters.degree || t.degree === filters.degree) &&
          matchesQuery(
            [t.title, t.author, t.kind, t.field, t.dateLabel, ...t.supervisors.map((s) => s.name), t.abstract].join(" "),
            filters.search
          )
      ),
    [theses, filters]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <FilterBar
        query={filters.search}
        placeholder="Search by title, author, supervisor or topic"
        onQueryChange={(search) => setFilters({ search })}
        selects={[
          {
            label: "Field",
            value: filters.field,
            allLabel: "All fields",
            options: fieldOptions,
            onChange: (field) => setFilters({ field }),
          },
          {
            label: "Degree",
            value: filters.degree,
            allLabel: "PhD and MSc",
            options: degreeOptions,
            onChange: (degree) => setFilters({ degree }),
          },
        ]}
      />
      <ResultCount shown={filtered.length} total={theses.length} noun="theses and dissertations" onReset={reset} />

      {filtered.length === 0 ? (
        <NoResults message="No theses match your search" onReset={reset} />
      ) : (
        <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((thesis) => (
            <li key={thesis.slug}>
              <ThesisCard thesis={thesis} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
