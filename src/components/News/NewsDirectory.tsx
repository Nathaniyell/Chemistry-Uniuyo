"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { HiMagnifyingGlass, HiNewspaper } from "react-icons/hi2";
import type { NewsCardData, NewsCategory } from "@/lib/news";
import NewsCard from "./NewsCard";

const PAGE_SIZE = 12;
const CATEGORIES: ("All" | NewsCategory)[] = ["All", "Department", "Students"];

const normalise = (v: string) => v.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={clsx(
        "shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium leading-normal transition",
        active
          ? "border-primary bg-primary text-white shadow-sm"
          : "border-slate-300 bg-white text-slate-700 hover:border-primary/50 hover:text-primary"
      )}
    >
      {children}
    </button>
  );
}

export default function NewsDirectory({ news }: { news: NewsCardData[] }) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState<number | "All">("All");
  const [category, setCategory] = useState<"All" | NewsCategory>("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const years = useMemo(
    () => Array.from(new Set(news.map((n) => n.date.year).filter(Boolean))).sort((a, b) => b - a),
    [news]
  );

  const filtered = useMemo(() => {
    const terms = normalise(query.trim()).split(/\s+/).filter(Boolean);
    return news.filter((n) => {
      if (year !== "All" && n.date.year !== year) return false;
      if (category !== "All" && n.category !== category) return false;
      const haystack = normalise(`${n.title} ${n.excerpt}`);
      return terms.every((t) => haystack.includes(t));
    });
  }, [news, query, year, category]);

  const isFiltering = query.trim() !== "" || year !== "All" || category !== "All";
  // The latest story gets the featured slot only on the unfiltered view.
  const featured = isFiltering ? undefined : filtered[0];
  const rest = isFiltering ? filtered : filtered.slice(1);
  const shown = rest.slice(0, visible);

  const update = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setVisible(PAGE_SIZE);
  };
  const reset = () => {
    setQuery("");
    setYear("All");
    setCategory("All");
    setVisible(PAGE_SIZE);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      {/* Toolbar */}
      <div className="sticky top-[4.3rem] z-20 -mx-4 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:top-[5rem] lg:-mx-8 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full max-w-md">
            <span className="sr-only">Search news</span>
            <HiMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => update(setQuery)(e.target.value)}
              placeholder="Search news and events…"
              className="w-full rounded-full border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm leading-normal shadow-sm placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
            />
          </label>

          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:pb-0">
            <div role="group" aria-label="Filter by category" className="flex gap-2">
              {CATEGORIES.map((c) => (
                <Chip key={c} active={category === c} onClick={() => update(setCategory)(c)}>
                  {c}
                </Chip>
              ))}
            </div>
            <span className="mx-1 w-px shrink-0 bg-slate-200" aria-hidden />
            <div role="group" aria-label="Filter by year" className="flex gap-2">
              {(["All", ...years] as const).map((y) => (
                <Chip key={y} active={year === y} onClick={() => update(setYear)(y)}>
                  {y === "All" ? "All years" : y}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-500" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "story" : "stories"}
        {isFiltering && (
          <button type="button" onClick={reset} className="ml-3 font-semibold text-primary hover:underline">
            Clear filters
          </button>
        )}
      </p>

      {filtered.length === 0 ? (
        <div className="my-16 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
          <HiNewspaper className="size-10 text-slate-300" aria-hidden />
          <p className="text-lg font-semibold text-slate-700">No stories match your filters</p>
          <button type="button" onClick={reset} className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800">
            Clear filters
          </button>
        </div>
      ) : (
        <>
          {featured && (
            <div className="mt-6">
              <h2 className="sr-only">Latest story</h2>
              <NewsCard news={featured} variant="featured" priority />
            </div>
          )}

          <h2 className="sr-only">{isFiltering ? "Results" : "More stories"}</h2>
          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((n) => (
              <li key={n.slug}>
                <NewsCard news={n} />
              </li>
            ))}
          </ul>

          {rest.length > visible && (
            <div className="mt-12 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="rounded-full border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                Load more stories
              </button>
              <span className="text-xs text-slate-500">
                Showing {shown.length + (featured ? 1 : 0)} of {filtered.length}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
