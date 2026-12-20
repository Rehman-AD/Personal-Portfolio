import { cacheLife } from "next/cache";
import { site } from "@/content/site";

export type Post = { title: string; link: string; meta: string };

const pick = (xml: string, tag: string) => {
  const m = xml.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  return m ? m[1].trim() : "";
};

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/** Latest Medium articles from the public RSS feed, cached for an hour.
 *  Returns [] if there's no username or Medium can't be reached — the section then just links to the profile. */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  if (!site.mediumUser) return [];
  try {
    const res = await fetch(`https://medium.com/feed/@${site.mediumUser}`, {
      headers: { "User-Agent": "Mozilla/5.0 (portfolio site; Medium RSS reader)" },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return xml
      .split("<item>")
      .slice(1, 4)
      .map((it) => {
        const date = new Date(pick(it, "pubDate"));
        return {
          title: decode(pick(it, "title")),
          link: pick(it, "link").split("?")[0], // drop Medium's tracking query
          meta: isNaN(date.getTime()) ? "Medium" : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }), // same date Medium shows
        };
      })
      .filter((p) => p.title && p.link);
  } catch {
    return [];
  }
}
