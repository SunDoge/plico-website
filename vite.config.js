import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  plugins: [tailwindcss(), sveltekit({ adapter: adapter({ pages: 'dist', assets: 'dist' }) })],
  define: {
    __HAS_GALLERY__: JSON.stringify(command === 'build' && Boolean(process.env.PLICO_GALLERY_DIR)),
  },
}));
