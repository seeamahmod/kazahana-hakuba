// Writes a 640px copy of every photo in src/assets/img and records the real sizes in src/data/photo-sizes.json.
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../src/assets/img/", import.meta.url));
const files = (await readdir(dir)).filter((f) => f.endsWith(".webp") && !f.endsWith("-640.webp")).sort();
const sizes = {};
for (const f of files) {
  const name = f.replace(".webp", "");
  const { width, height } = await sharp(dir + f).metadata();
  sizes[name] = [width, height];
  await sharp(dir + f).resize({ width: 640 }).webp({ quality: 76 }).toFile(`${dir}${name}-640.webp`);
}
await writeFile(fileURLToPath(new URL("../src/data/photo-sizes.json", import.meta.url)), JSON.stringify(sizes, null, 2) + "\n");
console.log(`${files.length} photos`);
