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

type NewsSource = (typeof NEWS_SOURCES)[number];

const clearTextFromHTML = (html: string) => {
  return html
    .replace(/<\/?[a-z][^>]*>/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const fetchNews = async (source: NewsSource) => {
  const xml = await $fetch<string>(source.rssUrl, {
    responseType: "text",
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
    id: String(item.guid ?? item.link ?? index),
    title: item.title ?? "",
    description: clearTextFromHTML(item.description ?? ""),
    link: item.link ?? "",
    image_url: item.enclosure?.url ?? "",
    published_at: item.pubDate ?? "",
  }));

  return news;
};

export default defineEventHandler(async () => {
  const allNews = await Promise.all(NEWS_SOURCES.map((source) => fetchNews(source)));
  const newsSortedByPublished = allNews
    .flat()
    .toSorted((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));

  return newsSortedByPublished;
});
