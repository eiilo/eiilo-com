// Draws the picture that a shared link shows, public/og.png (1200 by 630),
// for the three eiilo sites. Each is a photograph of a home page's first
// screen, without the bar and the buttons, so it follows the design:
//
//   npm run build            (here and in games-eiilo-com)
//   node scripts/share-cards.mjs
//
// It also draws public/logo.png, the logo on a square, for search engines,
// and public/apple-touch-icon.png, for phones' home screens.
//
// The other two repositories are expected next to this one. Needs Chromium
// (or CHROME=/path/to/chrome) and ImageMagick.
import { execFile, execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { promisify } from "node:util";

const root = join(import.meta.dirname, "..", "..");
const headline = "We make <em>fun</em> games and <em>great</em> software";
const cards = [
  { site: "eiilo-com", page: "eiilo-com" },
  { site: "games-eiilo-com", page: "games-eiilo-com" },
  // The blog has no first screen of its own: it borrows eiilo.com's.
  { site: "blog-eiilo-com", page: "eiilo-com", headline: "The eiilo <em>blog</em>" },
];

const style = `<style>
  .nav, .hero-next, .hero .buttons, .skip { display: none !important; }
  .hero { height: 630px !important; min-height: 0 !important; }
  .hero:not(.is-compact) .logo3d { width: 36rem; }
</style>`;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const work = mkdtempSync(join(tmpdir(), "share-cards-"));

for (const card of cards) {
  const dist = join(root, card.page, "dist");
  let html = readFileSync(join(dist, "index.html"), "utf8").replace("</head>", `${style}</head>`);
  if (card.headline) {
    if (!html.includes(headline)) throw new Error("The headline of eiilo.com changed: change it here too.");
    html = html.replaceAll(headline, card.headline);
  }
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    const file = join(dist, pathname);
    if (pathname !== "/" && !existsSync(file)) return response.writeHead(404).end();
    response.writeHead(200, { "content-type": types[pathname === "/" ? ".html" : extname(file)] ?? "" });
    response.end(pathname === "/" ? html : readFileSync(file));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const shot = join(work, `${card.site}.png`);
  // Taller than the card, then cut: headless Chromium's page is shorter than
  // its window.
  await promisify(execFile)(process.env.CHROME ?? "chromium", [
    "--headless", "--hide-scrollbars", "--force-prefers-reduced-motion", "--virtual-time-budget=6000",
    `--user-data-dir=${join(work, "profile")}`, "--window-size=1200,800", `--screenshot=${shot}`,
    `http://127.0.0.1:${server.address().port}/`,
  ]);
  server.close();
  const out = join(root, card.site, "public", "og.png");
  execFileSync("magick", [shot, "-crop", "1200x630+0+0", "+repage", "-strip", "-colors", "256", `PNG8:${out}`]);
  console.log(out);
}

const square = join(work, "logo.svg");
const logo = readFileSync(join(root, "eiilo-com", "src", "assets", "logo.svg"), "utf8");
writeFileSync(square, logo.replace(/viewBox="[^"]*"/, 'viewBox="183 192 620 620"'));
const png = join(root, "eiilo-com", "public", "logo.png");
execFileSync("magick", ["-background", "#171b2a", square, "-resize", "512x512", "-flatten", "-strip", `PNG8:${png}`]);
console.log(png);

const icon = join(root, "eiilo-com", "src", "assets", "icon.svg");
for (const { site } of cards) {
  const out = join(root, site, "public", "apple-touch-icon.png");
  execFileSync("magick", ["-density", "400", icon, "-resize", "180x180", "-strip", `PNG8:${out}`]);
  console.log(out);
}
rmSync(work, { recursive: true });
