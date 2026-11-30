import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readComponentExamples } from './scripts/component-examples.mjs';

export default defineConfig(async ({ command }) => {
  const gallery = command === 'build' && process.env.PLICO_GALLERY_DIR;
  const directory = gallery
    ? pathToFileURL(resolve(gallery, 'component-source') + sep)
    : new URL('./src/lib/examples/', import.meta.url);
  const examples = await readComponentExamples(directory);
  return {
    plugins: [
      tailwindcss(),
      sveltekit({
        adapter: adapter({ pages: 'dist', assets: 'dist' }),
        prerender: {
          handleHttpError: ({ status, path, message }) => {
            // The build script validates and copies the Gallery after prerendering.
            if (gallery && status === 404 && path === '/gallery/') return;
            throw new Error(message);
          },
        },
      }),
    ],
    define: {
      __HAS_GALLERY__: JSON.stringify(Boolean(gallery)),
      __COMPONENT_EXAMPLES__: JSON.stringify(examples.map(({ source, ...example }) => example)),
      __COMPONENT_SOURCE__: JSON.stringify(Object.fromEntries(examples.map(({ slug, source }) => [slug, source]))),
    },
  };
});
