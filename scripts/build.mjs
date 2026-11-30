import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const gallery = process.env.PLICO_GALLERY_DIR;
const bundles = ['pkg', 'previews'];
const bindings = 'plico_web_host.js';
const wasmName = 'plico_web_host_bg.wasm';
const galleryFiles = ['index.html', 'main.js', 'embedded-document.js', 'preview-runtime.js', ...bundles.flatMap((dir) => [
  `${dir}/${bindings}`, `${dir}/${wasmName}`,
])];

if (gallery) {
  for (const file of galleryFiles) {
    const asset = await stat(`${gallery}/${file}`);
    if (!asset.isFile() || asset.size === 0) throw new Error(`Invalid Gallery asset: ${file}`);
    if (asset.size > 25 * 1024 * 1024) throw new Error(`Gallery asset exceeds the Workers limit: ${file}`);
  }
}

const build = Bun.spawn(['bun', 'run', 'vite', 'build'], { cwd: root.pathname, stdout: 'inherit', stderr: 'inherit' });
const status = await build.exited;
if (status !== 0) process.exit(status);

if (gallery) {
  const output = new URL('dist/gallery/', root);
  await cp(gallery, output, {
    recursive: true,
    filter: (source) => !source.endsWith('/component-source'),
  });

  for (const bundle of bundles) {
    const directory = new URL(`${bundle}/`, output);
    const wasm = new URL(wasmName, directory);
    const runtime = new URL('runtime/', directory);
    const hash = createHash('sha256').update(await readFile(wasm)).digest('hex').slice(0, 20);
    const filename = `plico_web_host_bg.${hash}.wasm`;
    const entry = new URL(bindings, directory);
    const js = await readFile(entry, 'utf8');
    const original = `new URL('${wasmName}', import.meta.url)`;
    if (!js.includes(original)) throw new Error(`Could not locate the WASM URL in ${bundle} bindings`);
    await mkdir(runtime);
    await rename(wasm, new URL(filename, runtime));
    await writeFile(entry, js.replaceAll(original, `new URL('runtime/${filename}', import.meta.url)`));
  }
}
