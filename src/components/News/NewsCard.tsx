import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { HiArrowRight, HiCalendarDays, HiMegaphone, HiPhoto } from "react-icons/hi2";
import type { NewsCardData } from "@/lib/news";

type Props = { news: NewsCardData; variant?: "default" | "featured"; priority?: boolean };

export function CategoryBadge({ category, className }: { category: NewsCardData["category"]; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
        category === "Students"
          ? "bg-orange-50 text-orange-700 ring-orange-600/20"
          : "bg-blue-50 text-blue-700 ring-blue-600/20",
        className
      )}
    >
      {category}
    </span>
  );
}

/** Shown for announcements that have no photos (previously these displayed the logo, stretched). */
function Placeholder({ category }: { category: NewsCardData["category"] }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 text-white">
      <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-secondary/25 blur-2xl" aria-hidden />
      <HiMegaphone className="size-10 text-orange-300" aria-hidden />
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
        {category === "Students" ? "Student notice" : "Announcement"}
      </span>
    </div>
  );
}

export default function NewsCard({ news, variant = "default", priority }: Props) {
  const featured = variant === "featured";

  return (
    <Link
      href={news.href}
      className={clsx(
        "group flex h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
        featured ? "flex-col lg:flex-row" : "flex-col"
      )}
    >
      <div
        className={clsx(
          "relative shrink-0 overflow-hidden bg-slate-100",
          featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[22rem] lg:w-[58%]" : "aspect-[16/10]"
        )}
      >
        {news.image ? (
          <Image
            src={news.image}
            alt=""
            fill
            priority={priority}
            placeholder="blur"
            sizes={featured ? "(max-width: 1024px) 100vw, 700px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"}
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <Placeholder category={news.category} />
        )}
        {news.photoCount > 1 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            <HiPhoto className="size-3.5" aria-hidden />
            {news.photoCount}
            <span className="sr-only">photos</span>
          </span>
        )}
      </div>

      <div className={clsx("flex flex-1 flex-col gap-3 leading-normal", featured ? "p-6 lg:p-10" : "p-5")}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          <CategoryBadge category={news.category} />
          <time dateTime={news.date.iso} className="inline-flex items-center gap-1">
            <HiCalendarDays className="size-3.5" aria-hidden />
            {news.date.label}
          </time>
          <span aria-hidden>·</span>
          <span>{news.readingMinutes} min read</span>
        </div>

        <h3
          className={clsx(
            "font-bold text-blue-950 transition-colors group-hover:text-primary",
            featured ? "text-2xl leading-tight lg:text-3xl" : "line-clamp-3 text-lg leading-snug"
          )}
        >
          {news.title}
        </h3>

        <p className={clsx("text-sm leading-relaxed text-slate-600", featured ? "line-clamp-4 lg:text-base" : "line-clamp-3")}>
          {news.excerpt}
        </p>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
          Read story
          <HiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
