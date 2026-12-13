import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE, url } from "../data/site";

export async function GET(context) {
  const notas = (await getCollection("notas", ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: new URL(url("/"), context.site).href,
    items: notas.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.date,
      link: url(`/notas/${n.id}/`),
    })),
    customData: "<language>es</language>",
  });
}
