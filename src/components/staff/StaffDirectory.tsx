"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { HiMagnifyingGlass, HiXMark } from "react-icons/hi2";
import { RANK_GROUPS } from "@/lib/staffRanks";
import type { StaffCardData } from "@/lib/lecturers";
import StaffCard from "./StaffCard";

const ALL = "All units";

const normalise = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

export default function StaffDirectory({ staff }: { staff: StaffCardData[] }) {
  const [query, setQuery] = useState("");
  const [unit, setUnit] = useState(ALL);

  const units = useMemo(() => {
    const counts = new Map<string, number>();
    staff.forEach((s) => counts.set(s.unit, (counts.get(s.unit) ?? 0) + 1));
    return Array.from(counts.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [staff]);

  const filtered = useMemo(() => {
    const q = normalise(query.trim());
    return staff.filter((s) => {
      if (unit !== ALL && s.unit !== unit) return false;
      if (!q) return true;
      const haystack = normalise(
        [s.name, s.honorific, s.rankLabel, s.position, s.unit, ...s.researchAreas].filter(Boolean).join(" ")
      );
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [staff, query, unit]);

  const groups = RANK_GROUPS.map((group) => ({
    ...group,
    members: filtered.filter((s) => s.rankKey === group.key),
  })).filter((g) => g.members.length > 0);

  const isFiltering = query.trim() !== "" || unit !== ALL;
  const reset = () => {
    setQuery("");
    setUnit(ALL);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Toolbar */}
      <div className="sticky top-[4.3rem] z-20 -mx-4 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:top-[5rem] lg:-mx-8 lg:px-8">
        <div className="flex flex-col gap-3">
          <label className="relative block w-full max-w-md">
            <span className="sr-only">Search teaching staff</span>
            <HiMagnifyingGlass
              className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or research area…"
              className="w-full rounded-full border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm leading-normal shadow-sm placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
            />
          </label>

          <div
            role="group"
            aria-label="Filter by unit"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0 [scrollbar-width:none]"
          >
            {[[ALL, staff.length] as const, ...units].map(([name, count]) => {
              const active = unit === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setUnit(name)}
                  aria-pressed={active}
                  className={clsx(
                    "shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium leading-normal transition",
                    active
                      ? "border-primary bg-primary text-white shadow-sm"
                      : "border-slate-300 bg-white text-slate-700 hover:border-primary/50 hover:text-primary"
                  )}
                >
                  {name}
                  <span className={clsx("ml-1.5 text-xs", active ? "text-white/80" : "text-slate-400")}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-500" aria-live="polite">
        Showing {filtered.length} of {staff.length} academic staff
        {isFiltering && (
          <button type="button" onClick={reset} className="ml-3 font-semibold text-primary hover:underline">
            Clear filters
          </button>
        )}
      </p>

      {groups.length === 0 ? (
        <div className="my-16 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
          <HiXMark className="size-10 text-slate-300" aria-hidden />
          <p className="text-lg font-semibold text-slate-700">No staff match your search</p>
          <p className="max-w-md text-sm leading-relaxed text-slate-500">
            Try a different name or research topic, or clear the unit filter.
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Clear filters
          </button>
        </div>
      ) : (
        groups.map((group) => (
          <section key={group.key} aria-labelledby={`rank-${group.key}`} className="mt-10 first-of-type:mt-6">
            <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-3">
              <h2 id={`rank-${group.key}`} className="text-2xl font-bold text-blue-950">
                {group.label}
              </h2>
              <span className="text-md font-bold text-slate-500">{group.members.length}</span>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {group.members.map((member) => (
                <li key={member.slug}>
                  <StaffCard staff={member} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
