import { getCollection, type CollectionEntry } from "astro:content";

// Drafts show up in `npm run dev` and are left out of the built site.
const visible = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !data.draft;

const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export async function getUpdates(): Promise<CollectionEntry<"updates">[]> {
  return (await getCollection("updates", visible)).sort(newestFirst);
}

// "Mon, Sep 23, 2024"
export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

// The first sentences of an update without the Markdown, for the line that a
// search result or a shared link shows under the title.
export function summary(markdown = "", max = 160) {
  const text = markdown
    .trim()
    .split(/\n\s*\n/)[0]
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*`]/g, "")
    .replace(/\s+/g, " ");
  if (text.length <= max) return text;
  const start = text.slice(0, max);
  return start.match(/^.*[.!?](?=\s)/)?.[0] ?? `${start.replace(/\s+\S*$/, "")}…`;
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
