// Kept free of data imports so client components can use it without bundling lecturersData.

export type RankKey = "professor" | "associate" | "senior" | "lecturer";

export const RANK_GROUPS: { key: RankKey; label: string; pattern: RegExp }[] = [
  { key: "professor", label: "Professors", pattern: /^professor\b/i },
  { key: "associate", label: "Associate Professors", pattern: /^(associate professor|reader)\b/i },
  { key: "senior", label: "Senior Lecturers", pattern: /^senior lecturer\b/i },
  {
    key: "lecturer",
    label: "Lecturers",
    pattern: /^(lecturer\s*(i{1,2}|1|2)?|assistant lecturer|graduate assistant)\b/i,
  },
];
