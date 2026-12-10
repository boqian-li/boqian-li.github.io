// Fetch GitHub star counts for every code link in src/data/publication.ts
// and write them to src/data/github-stars.json, which the page imports.
// Runs before each build (CI and `npm run build`). If a request fails, the
// previous count is kept, so a flaky network never blanks the numbers.
import { readFile, writeFile } from "node:fs/promises";

const PUBLICATIONS = new URL("../src/data/publication.ts", import.meta.url);
const OUTPUT = new URL("../src/data/github-stars.json", import.meta.url);

const source = await readFile(PUBLICATIONS, "utf8");
const urls = [...new Set([...source.matchAll(/codeUrl:\s*"(https:\/\/github\.com\/[^"]+)"/g)].map((m) => m[1]))];

let previous = {};
try {
  previous = JSON.parse(await readFile(OUTPUT, "utf8")).stars ?? {};
} catch {
  /* first run */
}

const headers = { Accept: "application/vnd.github+json", "User-Agent": "boqian-li.github.io-build" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const stars = {};
for (const url of urls) {
  const m = url.match(/github\.com\/([^/]+)\/([^/#?]+)/);
  if (!m) continue;
  try {
    const res = await fetch(`https://api.github.com/repos/${m[1]}/${m[2]}`, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    stars[url] = (await res.json()).stargazers_count;
  } catch (err) {
    if (previous[url] !== undefined) stars[url] = previous[url];
    console.warn(`[fetch-stars] ${url}: ${err.message}; kept ${previous[url] ?? "none"}`);
  }
}

await writeFile(OUTPUT, JSON.stringify({ updatedAt: new Date().toISOString(), stars }, null, 2) + "\n");
console.log(`[fetch-stars] ${Object.keys(stars).length}/${urls.length} repos:`, stars);
