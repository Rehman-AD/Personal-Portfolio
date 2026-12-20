import { cacheLife } from "next/cache";
import { fallbackPosts, site } from "@/content/site";

export type Post = { title: string; link: string; meta: string };

const pick = (xml: string, tag: string) => {
  const m = xml.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  return m ? m[1].trim() : "";
};

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/** Latest Medium articles from the public RSS feed, cached for an hour. Falls back to the sample list. */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  if (!site.mediumUser) return fallbackPosts;
  try {
    const res = await fetch(`https://medium.com/feed/@${site.mediumUser}`);
    if (!res.ok) return fallbackPosts;
    const xml = await res.text();
    const items = xml.split("<item>").slice(1, 4);
    const posts = items.map((it) => {
      const date = new Date(pick(it, "pubDate"));
      return {
        title: decode(pick(it, "title")),
        link: pick(it, "link").split("?")[0],
        meta: isNaN(date.getTime()) ? "Medium" : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      };
    });
    return posts.length ? posts : fallbackPosts;
  } catch {
    return fallbackPosts;
  }
}
