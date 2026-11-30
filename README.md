# Plico website

The public component index for [Plico](https://github.com/SunDoge/plico). SvelteKit prerenders the site, and Cloudflare Workers Static Assets serves it. The homepage does not fetch the interactive Gallery until the visitor opens it.

## Build and preview

Install the pinned dependencies with `bun install --frozen-lockfile`. Run `bun run dev` to edit the site locally.

```sh
bun run build
python3 -m http.server 8080 --directory dist
```

The static build includes the component index, dedicated component pages, Rust examples, and screenshots captured from Plico. To add the interactive Gallery, first run the Web Gallery build in a Plico checkout using the wasm-bindgen version in that checkout's lockfile. Then pass the generated directory to the website build:

```sh
PLICO_GALLERY_DIR=../plico/target/plico-web-host bun run build
```

The site copies the Gallery to `dist/gallery/` and enables the interactive component previews. It checks the documented Rust against the Gallery's packaged examples before building. To update the displayed source, copy changes from Plico's `apps/gallery/src/component_preview/` to `src/lib/examples/`. The preview images in `static/assets/previews/` are captured from `/gallery/?component=<slug>` at 620 × 280 CSS pixels. Gallery source, components and the WASM build remain in Plico. Record the Plico revision used when updating the live demo.

## Cloudflare

Use the Cloudflare CLI `cf` with an authenticated account that can deploy Workers. The Worker name is `plico-website` and the custom domain is [plico.naiwa.dev](https://plico.naiwa.dev/).

```sh
PLICO_GALLERY_DIR=../plico/target/plico-web-host bun run build
cf deploy dist --dry-run
cf deploy dist
```

The build output is local. The Git repository contains the website source and the Gallery screenshot, not generated WASM.

The initial preview and deployed Gallery use the Plico `4f1f3723` working
tree with the browser Component Kit fallbacks and Gallery build adjustments.
The Plico logo is from `apps/gallery/assets/plico.svg`.

The deployed Gallery now uses Plico `82cd9a18`, including browser WGSL rendering.

The component previews on the deployed site use Plico `6ebc888f`.
