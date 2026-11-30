import { cp, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const dist = new URL("dist/", root);
const gallery = process.env.PLICO_GALLERY_DIR;
const galleryFiles = ["index.html", "main.js", "pkg/plico_web_host.js", "pkg/plico_web_host_bg.wasm"];

if (gallery) {
  for (const file of galleryFiles) {
    const asset = await stat(`${gallery}/${file}`);
    if (!asset.isFile() || asset.size === 0) throw new Error(`Invalid Gallery asset: ${file}`);
    if (asset.size > 25 * 1024 * 1024) throw new Error(`Gallery asset exceeds the Workers limit: ${file}`);
  }
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist);
await cp(new URL("public/", root), dist, { recursive: true });

if (gallery) {
  await cp(gallery, new URL("gallery/", dist), { recursive: true });
  const index = new URL("index.html", dist);
  const html = await readFile(index, "utf8");
  await writeFile(index, html.replace("<!-- live-gallery -->", '<a class="button secondary" href="./gallery/">Run the gallery <span aria-hidden="true">↗</span></a>'));
}
