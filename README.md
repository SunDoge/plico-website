# Plico website

The public component index for [Plico](https://github.com/SunDoge/plico). SvelteKit prerenders the site, and Cloudflare Workers Static Assets serves it. The homepage does not fetch the interactive Gallery until the visitor opens it.

## Build and preview

Install the pinned dependencies with `bun install --frozen-lockfile`. Run `bun run dev` to edit the site locally.

```sh
bun run build
python3 -m http.server 8080 --directory dist
```

The static build includes the component index, dedicated component pages, and Rust examples. To add the interactive Gallery, first run the Web Gallery build in a Plico checkout using the wasm-bindgen version in that checkout's lockfile. From the Plico checkout, run `bash crates/plico-web-host/web/build.sh`. Then pass the generated directory to the website build:

```sh
PLICO_GALLERY_DIR=../plico/target/plico-web-host bun run build
```

The site copies the Gallery to `dist/gallery/`. Each browser-supported component page embeds the Gallery in its initial HTML and shows a loading indicator until the first Rust frame is ready. Component pages share a preview-only WASM bundle. The full Gallery loads its own bundle when opened without a component. Both WASM files have content-based names for browser caching. The build uses the packaged Rust examples to generate component pages and copyable source snippets. Add a `.rs` preview in Plico's `apps/gallery/src/component_preview/` and rebuild the Web Gallery to publish its page. A `component__variant.rs` file adds an interactive variant and its Rust example to the component page. `src/lib/catalog.js` can supply a custom title, grouping, and API reference. The docs-only build uses the local examples in `src/lib/examples/`. Gallery source, components and the WASM build remain in Plico. Record the Plico revision used when updating the live demo.

## Cloudflare

Use the Cloudflare CLI `cf` with an authenticated account that can deploy Workers. The Worker name is `plico-website` and the custom domain is [plico.naiwa.dev](https://plico.naiwa.dev/).

```sh
PLICO_GALLERY_DIR=../plico/target/plico-web-host bun run build
cf deploy dist --dry-run
cf deploy dist
```

The build output is local. The Git repository contains the website source and the Gallery screenshot, not generated WASM.

The Gallery, component previews, and bundled Rust examples use [Plico 0.8.0 at `e4c98822`](https://github.com/SunDoge/plico/commit/e4c98822daf07e2e0224ce99c645715a6412b5c1).
The Plico logo is from `apps/gallery/assets/plico.svg`.
