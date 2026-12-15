import { HiMagnifyingGlass } from "react-icons/hi2";

type Select = {
  label: string;
  value: string;
  allLabel: string;
  options: { value: string; label: string; count: number }[];
  onChange: (value: string) => void;
};

type Props = {
  query: string;
  placeholder: string;
  onQueryChange: (value: string) => void;
  selects: Select[];
};

const FIELD =
  "w-full rounded-full border border-slate-300 bg-white py-2.5 text-sm leading-normal shadow-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15";

export default function FilterBar({ query, placeholder, onQueryChange, selects }: Props) {
  return (
    <div role="search" className="flex flex-col gap-3 md:flex-row">
      <label className="relative block md:flex-1">
        <span className="sr-only">{placeholder}</span>
        <HiMagnifyingGlass
          className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={placeholder}
          className={`${FIELD} pl-10 pr-4 placeholder:text-slate-500`}
        />
      </label>
      {selects.map((select) => (
        <label key={select.label} className="block md:w-60">
          <span className="sr-only">{select.label}</span>
          <select value={select.value} onChange={(e) => select.onChange(e.target.value)} className={`${FIELD} px-4`}>
            <option value="">{select.allLabel}</option>
            {select.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label} ({option.count})
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}

export function NoResults({ message, onReset }: { message: string; onReset: () => void }) {
  return (
    <div className="my-12 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
      <p className="text-lg font-semibold text-slate-700">{message}</p>
      <p className="max-w-md text-sm leading-relaxed text-slate-500">Try fewer or different words, or clear the filters.</p>
      <button
        type="button"
        onClick={onReset}
        className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
      >
        Clear filters
      </button>
    </div>
  );
}

export function ResultCount({ shown, total, noun, onReset }: { shown: number; total: number; noun: string; onReset: () => void }) {
  return (
    <p className="mt-6 text-sm text-slate-500" aria-live="polite">
      {shown === total ? `${total} ${noun}` : `Showing ${shown} of ${total} ${noun}`}
      {shown !== total && (
        <button type="button" onClick={onReset} className="ml-3 font-semibold text-primary hover:underline">
          Clear filters
        </button>
      )}
    </p>
  );
}

/** Options for a select, with how many results each gives. Values with no results never appear. */
export function countOptions<T>(items: T[], getValues: (item: T) => string[]) {
  const counts = new Map<string, number>();
  items.forEach((item) => getValues(item).forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1)));
  return Array.from(counts, ([value, count]) => ({ value, label: value, count })).sort((a, b) =>
    a.label.localeCompare(b.label)
  );
}
