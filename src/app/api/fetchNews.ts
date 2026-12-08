import { fetchWithTimeout } from "../utils/fetchWithTimeout";
import { sanitizeSummary } from "../utils/sanitizeSummary";
import { NewsArticle } from "./newsTypes";

// Shown on the /news list page and homepage teasers
export const NEWS_LIST_LIMIT = 12;
// Only the latest articles get a /news/[id] page; any older id returns 404.
// Those pages repeat other publishers' summaries, so they are noindexed and
// ad-free — the window just keeps fresh links from /news and the homepage working.
export const NEWS_ARTICLE_WINDOW = 48;

export const fetchNews = async (
  limit: number = NEWS_LIST_LIMIT
): Promise<NewsArticle[]> => {
  try {
    // Always request the full window so every caller shares one cached
    // response: /news and the homepage can then only link to articles that
    // /news/[id] is able to find.
    // `ordering` is the API's default, but spelling it out gives this request
    // a new cache key: an older version fetched `?limit=48` with
    // `revalidate: false`, and that never-expiring entry can survive in the
    // Next/Vercel data cache across deploys, freezing the feed.
    const response = await fetchWithTimeout(
      `https://api.spaceflightnewsapi.net/v4/articles/?limit=${NEWS_ARTICLE_WINDOW}&ordering=-published_at`,
      {
        next: { revalidate: 600 },
      } as RequestInit
    );
    if (!response.ok) return [];
    const data = await response.json();
    if (!Array.isArray(data?.results)) return [];
    return (
      data.results
        // APOD posts arrive with the APOD site's menu text as their summary,
        // and the homepage already shows APOD straight from NASA.
        .filter((article: NewsArticle) => !article.title?.startsWith("APOD:"))
        .map((article: NewsArticle) => ({
          ...article,
          summary: sanitizeSummary(article.summary),
        }))
        .slice(0, limit)
    );
  } catch (error) {
    console.error("fetchNews: Error fetching news:", error);
    return [];
  }
};
