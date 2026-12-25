// Cuts Shippori Mincho down to the characters used on the site: one small file for the accents, one for the Japanese page.
import subsetFont from "subset-font";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const source = await readFile(join(root, "node_modules/@fontsource/shippori-mincho/files/shippori-mincho-japanese-500-normal.woff"));
const japanese = (text) => new Set(text.match(/[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/g) ?? []);

const files = (await readdir(join(root, "src"), { recursive: true })).filter((f) => /\.tsx?$/.test(f));
let accents = "";
let page = "";
for (const f of files) {
  const text = await readFile(join(root, "src", f), "utf8");
  if (/(^|[\\/])(ja\.ts|Japanese\.tsx)$/.test(f)) page += text;
  else accents += text;
}
const small = japanese(accents);
const rest = new Set([...japanese(page)].filter((c) => !small.has(c)));

await mkdir(join(root, "src/assets/fonts"), { recursive: true });
for (const [name, chars] of [["accent", small], ["page", rest]]) {
  const out = await subsetFont(source, [...chars].join(""), { targetFormat: "woff2" });
  await writeFile(join(root, `src/assets/fonts/shippori-${name}.woff2`), out);
  console.log(name, chars.size, "characters", Math.round(out.length / 1024), "KB");
}
