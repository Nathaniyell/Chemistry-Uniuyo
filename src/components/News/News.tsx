import { RouteLinkBtn } from "@/components";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { getNewsCards } from "@/lib/news";
import NewsCard from "./NewsCard";

/** Homepage "Recent News" block: the six latest stories. */
const News = () => {
  const news = getNewsCards(6);

  return (
    <>
      <ul className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
        {news.map((item) => (
          <li key={item.slug}>
            <NewsCard news={item} />
          </li>
        ))}
      </ul>
      <RouteLinkBtn
        href="/recent-news"
        variant="primary"
        className="mx-auto mt-8 text-white flex items-center lg:w-1/3"
      >
        See all news
        <MdOutlineKeyboardDoubleArrowRight className="ml-1 animate-pulse text-lg text-secondary" />
      </RouteLinkBtn>
    </>
  );
};

export default News;
