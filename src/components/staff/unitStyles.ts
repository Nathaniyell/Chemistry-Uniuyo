// Lives under src/components (not src/lib) on purpose: tailwind.config.ts only scans
// src/app and src/components, so class names written anywhere else get purged.

const UNIT_STYLES: Record<string, { badge: string; dot: string }> = {
  "Organic Chemistry": { badge: "bg-red-50 text-red-700 ring-red-600/20", dot: "bg-red-500" },
  "Inorganic Chemistry": { badge: "bg-amber-50 text-amber-800 ring-amber-600/20", dot: "bg-amber-500" },
  "Analytical Chemistry": { badge: "bg-violet-50 text-violet-700 ring-violet-600/20", dot: "bg-violet-500" },
  "Physical Chemistry": { badge: "bg-stone-100 text-stone-700 ring-stone-600/20", dot: "bg-stone-500" },
  "Environmental Chemistry": { badge: "bg-green-50 text-green-700 ring-green-600/20", dot: "bg-green-500" },
  "Environmental / Analytical Chemistry": {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    dot: "bg-emerald-500",
  },
  "Environmental / Nanochemistry": { badge: "bg-teal-50 text-teal-700 ring-teal-600/20", dot: "bg-teal-500" },
  "Industrial Chemistry": { badge: "bg-cyan-50 text-cyan-700 ring-cyan-600/20", dot: "bg-cyan-500" },
  "Petroleum Chemistry": { badge: "bg-slate-100 text-slate-700 ring-slate-600/20", dot: "bg-slate-500" },
};

const FALLBACK = { badge: "bg-sky-50 text-sky-700 ring-sky-600/20", dot: "bg-sky-500" };

export const getUnitStyle = (unit: string) => UNIT_STYLES[unit] ?? FALLBACK;
