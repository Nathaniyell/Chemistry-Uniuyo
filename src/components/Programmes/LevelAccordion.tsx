"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { HiChevronDown } from "react-icons/hi2";

type Props = { id: string; title: string; summary: string; defaultOpen?: boolean; children: ReactNode };

/** A section that opens and closes. Its heading sticks below the nav bar, so it can be closed from anywhere inside. */
export default function LevelAccordion({ id, title, summary, defaultOpen, children }: Props) {
  const details = useRef<HTMLDetailsElement>(null);

  const toggle = (e: MouseEvent) => {
    const section = details.current;
    if (!section?.open) return;
    e.preventDefault();
    const heading = e.currentTarget.getBoundingClientRect().top;
    section.open = false;
    // Closing from part-way down would otherwise leave the reader far below, so keep the heading where it was.
    window.scrollBy({ top: section.getBoundingClientRect().top - heading, behavior: "instant" });
  };

  return (
    <details
      ref={details}
      id={id}
      open={defaultOpen}
      className="group scroll-mt-28 rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <summary
        onClick={toggle}
        className="sticky top-[90px] z-10 flex cursor-pointer list-none items-center gap-4 rounded-2xl bg-white px-5 py-4 leading-normal transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 group-open:rounded-b-none group-open:border-b group-open:border-slate-200 sm:px-6 [&::-webkit-details-marker]:hidden"
      >
        <h3 className="text-xl font-bold text-blue-950">{title}</h3>
        <span className="ml-auto text-right text-sm text-slate-600">{summary}</span>
        <HiChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="p-3 sm:p-6">{children}</div>
    </details>
  );
}
