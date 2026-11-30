# Plico website

The public component index for [Plico](https://github.com/SunDoge/plico). It is a static site served by Cloudflare Workers Static Assets. The homepage does not fetch the interactive Gallery until the visitor opens it.

## Build and preview

```sh
npm run build
python3 -m http.server 8080 --directory dist
```

The static build includes the component index and a screenshot from the actual Plico Gallery. To add the interactive Gallery, first run the Web Gallery build in a Plico checkout using the wasm-bindgen version in that checkout's lockfile. Then pass the generated directory to the website build:

```sh
PLICO_GALLERY_DIR=../plico/target/plico-web-host npm run build
```

The site copies the Gallery to `dist/gallery/` and adds its link. Gallery source, components and the WASM build remain in Plico. Record the Plico revision used when updating the live demo.

## Cloudflare

Use the Cloudflare CLI `cf` with an authenticated account that can deploy Workers. The Worker name is `plico-website`.

```sh
PLICO_GALLERY_DIR=../plico/target/plico-web-host npm run build
cf deploy dist --dry-run
cf deploy dist
```

The build output is local. The Git repository contains the website source and the Gallery screenshot, not generated WASM.

The initial preview and deployed Gallery use the Plico `4f1f3723` working
tree with the browser Component Kit fallbacks and Gallery build adjustments.
The Plico logo is from `apps/gallery/assets/plico.svg`.
