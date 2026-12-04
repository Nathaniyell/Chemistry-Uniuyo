import { Fragment } from "react";
import clsx from "clsx";

/**
 * Renders the paragraph strings from RecentNews.ts.
 * Supported conventions (unchanged from before, so no data has to be rewritten):
 *  - `<ul><li>…</li></ul>` inside a paragraph renders as a list (trusted, authored HTML)
 *  - text in "double quotes" is emphasised. Unlike before, the quote marks are kept:
 *    they mark real quotations, and dropping them changed the meaning.
 */
function renderText(text: string) {
  const quoteCount = (text.match(/"/g) ?? []).length;
  if (quoteCount === 0 || quoteCount % 2 !== 0) return text; // unbalanced → leave untouched

  return text.split(/("[^"]*")/).map((part, i) =>
    i % 2 === 1 ? (
      <q key={i} className="font-medium text-blue-950">
        {part.slice(1, -1)}
      </q>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

export default function NewsBody({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-slate-700 md:text-lg md:leading-8">
      {paragraphs.map((paragraph, index) => {
        const parts = paragraph.split(/(<ul>[\s\S]*?<\/ul>)/).map((p) => p.trim()).filter(Boolean);
        return parts.map((part, j) =>
          part.startsWith("<ul>") ? (
            <div
              key={`${index}-${j}`}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-base [&_li+li]:mt-2 [&_li]:pl-1 [&_ul]:list-none"
              dangerouslySetInnerHTML={{ __html: part }}
            />
          ) : (
            <p
              key={`${index}-${j}`}
              className={clsx(index === 0 && j === 0 && "text-lg font-medium leading-relaxed text-slate-800 md:text-xl md:leading-9")}
            >
              {renderText(part)}
            </p>
          )
        );
      })}
    </div>
  );
}
