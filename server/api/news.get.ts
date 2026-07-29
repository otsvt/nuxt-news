import { XMLParser } from "fast-xml-parser";

type LentaRssItem = {
  guid?: string | number;
  title?: string;
  link?: string;
  description?: string;
  pubDate?: string;
};

export default defineEventHandler(async () => {
  const response = await fetch("https://lenta.ru/rss/news");
  const xml = await response.text();

  const parser = new XMLParser();
  const parsedRss = parser.parse(xml);

  const rssItems = parsedRss.rss.channel.item as LentaRssItem[];

  const lentaNews = rssItems.map((item, index) => ({
    source: "Lenta.ru",
    id: String(item.guid ?? item.link ?? index),
    title: item.title ?? "",
    description: item.description ?? "",
    link: item.link ?? "",
    published_at: item.pubDate ?? "",
  }));

  return lentaNews;
});
