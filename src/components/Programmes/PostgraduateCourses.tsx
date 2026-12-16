"use client";

import clsx from "clsx";
import { useUrlFilters } from "@/components/Research/useUrlFilters";
import type { CourseList } from "@/lib/postgraduateCourses";
import CourseTable from "./CourseTable";

const FILTERS = ["degree", "field"] as const;

/** Pick a degree and a specialisation to see its courses. The choice is kept in the address, so it can be shared. */
export default function PostgraduateCourses({ lists, fields }: { lists: CourseList[]; fields: string[] }) {
  const [filters, setFilters] = useUrlFilters(FILTERS);
  const degrees = Array.from(new Set(lists.map((list) => list.degree)));
  const current = {
    degree: degrees.find((degree) => degree === filters.degree) ?? degrees[0],
    field: fields.find((field) => field === filters.field) ?? fields[0],
  };
  const list = lists.find((item) => item.degree === current.degree && item.field === current.field);

  return (
    <>
      <div className="mt-6 space-y-5">
        <Choice label="Degree" options={degrees} value={current.degree} onChange={(degree) => setFilters({ degree })} />
        <Choice label="Specialisation" options={fields} value={current.field} onChange={(field) => setFilters({ field })} />
      </div>

      {list && (
        <div className="pt-10">
          <h3 className="text-xl font-bold text-blue-950" aria-live="polite">
            {list.degree} {list.field}
          </h3>
          {list.semesters.some((semester) => semester.courses.some((course) => course.elective)) && (
            <p className="mt-1 text-sm leading-relaxed text-slate-600">Electives are not counted in the unit totals.</p>
          )}
          <div className="mt-4 grid items-start gap-6 lg:grid-cols-2">
            {list.semesters.map((semester) => (
              <CourseTable key={semester.title} title={semester.title} courses={semester.courses} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

type ChoiceProps = { label: string; options: string[]; value: string; onChange: (value: string) => void };

function Choice({ label, options, value, onChange }: ChoiceProps) {
  return (
    <div role="group" aria-label={label}>
      <p className="text-sm font-semibold leading-normal text-slate-600">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            onClick={() => onChange(option)}
            className={clsx(
              "rounded-full border px-4 py-2 text-sm font-semibold leading-normal transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
              option === value
                ? "border-primary bg-primary text-white"
                : "border-slate-300 bg-white text-blue-950 hover:border-primary hover:text-primary"
            )}
          >
            {option.replace(" Chemistry", "")}
          </button>
        ))}
      </div>
    </div>
  );
}
