import { cp, stat } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const gallery = process.env.PLICO_GALLERY_DIR;
const galleryFiles = ['index.html', 'main.js', 'pkg/plico_web_host.js', 'pkg/plico_web_host_bg.wasm'];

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
  await cp(gallery, new URL('dist/gallery/', root), { recursive: true });
}
