// The dates in the XML sitemap: when each page last changed. That is the
// last commit that touched the page's own files, so nobody has to keep a date
// by hand. The same file in the three eiilo sites; astro.config.mjs uses it.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

const git = (...args) => {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
};

// In a copy without the history every file seems to be from the last commit.
// No date is better than a wrong one: search engines stop trusting them. (The
// workflow in .github/workflows fetches the history for this.)
const hasHistory = git("rev-parse", "--is-shallow-repository") === "false";

/** `also`: what a page shows besides its own file, by the page's address. */
export const withDate = (also = {}) => (item) => {
  const { pathname } = new URL(item.url);
  const name = pathname.slice(1, -1) || "index";
  const files = [
    `src/pages/${name}.astro`,
    `src/pages/${name}/index.astro`,
    `src/pages/${name}.md`,
    `src/content/${name}.md`,
    `src/content/blog/${name}.md`,
    ...(also[pathname] ?? []),
  ].filter((file) => existsSync(file));
  const date = hasHistory && files.length > 0 && git("log", "-1", "--format=%cI", "--", ...files);
  return date ? { ...item, lastmod: date } : item;
};
