import { XMLParser } from "fast-xml-parser";

type RssItem = {
  guid?: string | number;
  title?: string;
  link?: string;
  description?: string;
  pubDate?: string;
  enclosure?: {
    url?: string;
  };
};

const NEWS_SOURCES = [
  {
    name: "Lenta.ru",
    rssUrl: "https://lenta.ru/rss/news",
    site: {
      domain: "lenta.ru",
      url: "https://lenta.ru",
    },
  },
  {
    name: "Агентство «Москва»",
    rssUrl: "https://www.mskagency.ru/rss/index.rss",
    site: {
      domain: "mskagency.ru",
      url: "https://www.mskagency.ru",
    },
  },
] as const;
const PAGE_SIZE = 4;

type NewsSource = (typeof NEWS_SOURCES)[number];
type NewsSourceDomain = NewsSource["site"]["domain"];

const clearTextFromHTML = (html: string) => {
  return html
    .replace(/<\/?[a-z][^>]*>/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const fetchNews = async (source: NewsSource) => {
  const xml = await $fetch<string>(source.rssUrl, {
    responseType: "text",
    retry: 1,
    timeout: 5000,
  });

  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "",
  });
  const parsedRss = parser.parse(xml);

  const rssItems = parsedRss.rss.channel.item as RssItem[];

  const news = rssItems.map((item, index) => ({
    source: source.name,
    source_url: source.site.url,
    source_domain: source.site.domain,
    id: item.link ?? `${source.site.domain}-${item.link ?? index}`,
    title: item.title ?? "",
    description: clearTextFromHTML(item.description ?? ""),
    link: item.link ?? "",
    image_url: item.enclosure?.url ?? "",
    published_at: item.pubDate ?? "",
  }));

  return news;
};

export default defineEventHandler(async (event) => {
  const query = getQuery(event);

  const querySearch = typeof query.search === "string" ? query.search.trim().toLowerCase() : "";

  const queryPage = Number(query.page);
  const page = Number.isInteger(queryPage) && queryPage > 0 ? queryPage : 1;
  const startIndexForPage = (page - 1) * PAGE_SIZE;

  const querySource = NEWS_SOURCES.some((source) => source.site.domain === query.source)
    ? (query.source as NewsSourceDomain)
    : null;

  const sourcesToFetch = querySource
    ? NEWS_SOURCES.filter((source) => source.site.domain === querySource)
    : NEWS_SOURCES;

  const newsResults = await Promise.allSettled(sourcesToFetch.map((source) => fetchNews(source)));
  const allSourcesFailed = newsResults.every((result) => result.status === "rejected");

  if (allSourcesFailed) {
    throw createError({
      statusCode: 502,
      statusMessage: "News sources are unavailable",
    });
  }

  const allNews = newsResults.flatMap((result) => {
    return result.status === "fulfilled" ? result.value : [];
  });

  const newsSortedByPublished = allNews.toSorted((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));

  const filteredNews = querySearch
    ? newsSortedByPublished.filter((item) => {
        return item.title.toLowerCase().includes(querySearch) || item.description.toLowerCase().includes(querySearch);
      })
    : newsSortedByPublished;

  const newsPerPage = filteredNews.slice(startIndexForPage, startIndexForPage + PAGE_SIZE);
  const totalPages = Math.ceil(filteredNews.length / PAGE_SIZE);

  return {
    news: newsPerPage,
    totalPages,
  };
});
