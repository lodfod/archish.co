import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";

const SITE = "https://www.archish.co";

/** What a link to each page shows in a chat. The images are in public/preview. */
const PAGES = [
  { path: "", image: "home", title: "archish arun", about: "archish.co" },
  { path: "gallery", image: "gallery", title: "photographs — archish arun", about: "a wall of photographs." },
  { path: "general", image: "bio", title: "about — archish arun", about: "archish.co" },
  { path: "build", image: "build", title: "things i've built — archish arun", about: "projects by archish arun." },
];

const tags = ({ image, title, about }: (typeof PAGES)[number]) =>
  [
    `<meta name="description" content="${about}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="archish arun" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${about}" />`,
    `<meta property="og:image" content="${SITE}/preview/${image}.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");

/**
 * Apps that show previews don't run the site, they only read its HTML. So each page
 * gets a copy of index.html with its own tags; vercel.json says which is served where.
 */
export function previews(): Plugin {
  return {
    name: "previews",
    apply: "build",
    async writeBundle({ dir }) {
      const html = await readFile(path.join(dir!, "index.html"), "utf8");
      if (!html.includes("<!-- preview -->")) throw new Error("index.html has no <!-- preview -->");
      for (const page of PAGES) {
        await mkdir(path.join(dir!, page.path), { recursive: true });
        await writeFile(path.join(dir!, page.path, "index.html"), html.replace("<!-- preview -->", tags(page)));
      }
    },
  };
}
