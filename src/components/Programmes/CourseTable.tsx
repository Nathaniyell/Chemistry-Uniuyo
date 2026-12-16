import type { Course } from "@/lib/undergraduateCourses";

const sumUnits = (courses: Course[]) => courses.reduce((total, course) => total + course.units, 0);

/** One semester's courses, with the total units. Electives are left out of the total. */
export default function CourseTable({ title, courses }: { title: string; courses: Course[] }) {
  const total = sumUnits(courses.filter((course) => !course.elective));
  const hasElectives = courses.some((course) => course.elective);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white leading-normal shadow-sm">
      <table className="w-full text-left text-sm">
        <caption className="border-b border-slate-200 bg-blue-50 px-4 py-3 text-left sm:px-5">
          <span className="flex items-baseline justify-between gap-4">
            <span className="text-base font-bold text-blue-950">{title}</span>
            <span className="text-slate-600">
              <strong className="text-blue-950">{total}</strong> units{hasElectives && " + electives"}
            </span>
          </span>
        </caption>
        <thead>
          <tr className="text-slate-600 [&>th]:px-4 [&>th]:py-2.5 [&>th]:font-semibold sm:[&>th]:px-5">
            <th scope="col" className="w-28">
              Code
            </th>
            <th scope="col" className="!px-0">
              Course
            </th>
            <th scope="col" className="text-right">
              Units
            </th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr
              key={course.code + course.title}
              className="border-t border-slate-100 align-top [&>td]:px-4 [&>td]:py-3 sm:[&>td]:px-5"
            >
              <td className="font-semibold text-slate-700">
                {course.code}
              </td>
              <td className="!px-0">
                <span className="font-medium text-blue-950">{course.title}</span>{" "}
                {course.elective && (
                  <span className="inline-block rounded-full bg-orange-50 px-2 text-xs font-semibold leading-5 text-orange-700 ring-1 ring-inset ring-orange-600/20">
                    Elective
                  </span>
                )}
                {course.prerequisites && (
                  <span className="mt-0.5 block text-slate-500">Needs {course.prerequisites.join(", ")}</span>
                )}
              </td>
              <td className="text-right font-semibold text-blue-950">{course.units}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
