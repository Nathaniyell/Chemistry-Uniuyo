import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import {
  HiArrowDownTray,
  HiArrowLeft,
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiCalendarDays,
  HiClock,
  HiUser,
} from "react-icons/hi2";
import { Breadcrumbs } from "@/components";
import NewsBody from "@/components/News/NewsBody";
import NewsCard, { CategoryBadge } from "@/components/News/NewsCard";
import NewsGallery from "@/components/News/NewsGallery";
import {
  NEWS_PATH,
  SITE_URL,
  getAdjacentNews,
  getAllNewsSlugs,
  getCategory,
  getExcerpt,
  getNewsBySlug,
  getNewsHref,
  getParagraphs,
  getPhotos,
  getReadingMinutes,
  getRelatedNews,
  parseNewsDate,
  toNewsCard,
  type NewsEntry,
} from "@/lib/news";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getAllNewsSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const item = getNewsBySlug(params.slug);
  if (!item) return { title: "Story not found" };

  const description = getExcerpt(item, 28);
  const photo = getPhotos(item)[0];
  const date = parseNewsDate(item.date);
  return {
    title: item.title.trim(),
    description,
    alternates: { canonical: getNewsHref(item) },
    openGraph: {
      type: "article",
      title: item.title.trim(),
      description,
      publishedTime: date.iso,
      authors: item.writtenBy ? [item.writtenBy] : undefined,
      images: photo ? [{ url: photo.src, width: photo.width, height: photo.height }] : undefined,
    },
    twitter: { card: photo ? "summary_large_image" : "summary", title: item.title.trim(), description },
  };
}

const isExternal = (href: string) => /^https?:\/\//.test(href);

export default function NewsArticlePage({ params }: Props) {
  const item = getNewsBySlug(params.slug);
  if (!item) notFound();

  const title = item.title.trim();
  const date = parseNewsDate(item.date);
  const photos = getPhotos(item);
  const paragraphs = getParagraphs(item);
  const category = getCategory(item);
  const url = `${SITE_URL}${getNewsHref(item)}`;
  const { newer, older } = getAdjacentNews(item);
  const related = getRelatedNews(item).map(toNewsCard);

  const share = [
    { label: "WhatsApp", icon: FaWhatsapp, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { label: "Facebook", icon: FaFacebookF, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { label: "X", icon: FaXTwitter, href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
    { label: "LinkedIn", icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title,
    datePublished: date.iso,
    image: photos.slice(0, 3).map((p) => `${SITE_URL}${p.src}`),
    author: item.writtenBy
      ? { "@type": "Person", name: item.writtenBy }
      : { "@type": "Organization", name: "Department of Chemistry, University of Uyo" },
    publisher: { "@type": "CollegeOrUniversity", name: "Department of Chemistry, University of Uyo", url: SITE_URL },
    mainEntityOfPage: url,
  };

  return (
    <article className="bg-slate-50 leading-normal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ---------------- Header ---------------- */}
      <header className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-secondary/20 blur-3xl" aria-hidden />
        <div className={`relative mx-auto max-w-4xl px-4 pt-6 sm:px-6 ${photos.length ? "pb-40 md:pb-56" : "pb-14"}`}>
          <div className="[&_a]:!text-blue-100 [&_nav]:!mt-0 [&_ol]:!px-0 [&_svg]:!text-blue-300">
            <Breadcrumbs array={[{ title: "News", href: NEWS_PATH }]} />
          </div>
          <CategoryBadge category={category} className="mt-4 !bg-white/10 !text-white !ring-white/25" />
          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl lg:leading-tight">{title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-blue-100">
            <time dateTime={date.iso} className="inline-flex items-center gap-1.5">
              <HiCalendarDays className="size-4" aria-hidden />
              {date.label}
            </time>
            <span className="inline-flex items-center gap-1.5">
              <HiClock className="size-4" aria-hidden />
              {getReadingMinutes(item)} min read
            </span>
            {item.writtenBy && (
              <span className="inline-flex items-center gap-1.5">
                <HiUser className="size-4" aria-hidden />
                {item.writtenBy}
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {photos.length > 0 && (
          <div className="-mt-32 md:-mt-48">
            <NewsGallery photos={photos} title={title} />
          </div>
        )}

        {/* ---------------- Body ---------------- */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <NewsBody paragraphs={paragraphs} />

          {item.attachments && item.attachments.length > 0 && (
            <div className="mt-10 rounded-xl border border-blue-100 bg-blue-50/60 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-900">Downloads &amp; links</h2>
              <ul className="mt-3 flex flex-wrap gap-3">
                {item.attachments.map((a) => {
                  const external = isExternal(a.href);
                  return (
                    <li key={a.href}>
                      <a
                        href={encodeURI(a.href)}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : { download: true })}
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
                      >
                        {external ? (
                          <HiArrowTopRightOnSquare className="size-4" aria-hidden />
                        ) : (
                          <HiArrowDownTray className="size-4" aria-hidden />
                        )}
                        {a.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
            <span className="text-sm font-semibold text-slate-600">Share</span>
            {share.map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Share on ${label}`}
                className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-primary hover:bg-primary hover:text-white"
              >
                <Icon className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <ArticleNav newer={newer} older={older} />
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16 border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 id="related-heading" className="text-2xl font-bold text-blue-950">
                More {category === "Students" ? "student" : "department"} news
              </h2>
              <Link href={NEWS_PATH} className="shrink-0 text-sm font-semibold text-primary hover:underline">
                All news →
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((n) => (
                <li key={n.slug}>
                  <NewsCard news={n} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}

function ArticleNav({ newer, older }: { newer?: NewsEntry; older?: NewsEntry }) {
  const linkClass =
    "group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm transition hover:border-primary/40";
  return (
    <nav aria-label="More stories" className="mt-6 grid gap-3 sm:grid-cols-2">
      {older ? (
        <Link href={getNewsHref(older)} className={linkClass}>
          <HiArrowLeft className="shrink-0 text-primary transition group-hover:-translate-x-0.5" aria-hidden />
          <span className="min-w-0">
            <span className="block text-xs text-slate-500">Older</span>
            <span className="line-clamp-2 font-semibold text-slate-800">{older.title}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
      {newer && (
        <Link href={getNewsHref(newer)} className={`${linkClass} justify-end text-right`}>
          <span className="min-w-0">
            <span className="block text-xs text-slate-500">Newer</span>
            <span className="line-clamp-2 font-semibold text-slate-800">{newer.title}</span>
          </span>
          <HiArrowRight className="shrink-0 text-primary transition group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </nav>
  );
}
