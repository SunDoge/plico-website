<script>
  import { onMount } from 'svelte';

  let { component } = $props();
  let showCode = $state(false);
  let running = $state(false);
  let copyStatus = $state('');
  let ready = $state(false);

  onMount(() => { ready = true; });

  async function copy() {
    try {
      await navigator.clipboard.writeText(component.code);
      copyStatus = 'Copied';
    } catch {
      copyStatus = 'Select the Rust code to copy it.';
    }
  }
</script>

<section aria-labelledby="example-heading" class="mt-8 overflow-hidden rounded-xl border border-line bg-white">
  <h2 id="example-heading" class="sr-only">Example</h2>
  <div class="flex min-h-13 items-center justify-between gap-3 border-b border-line px-3 sm:px-4">
    <div class="flex gap-1">
      <button type="button" disabled={!ready} aria-pressed={!showCode} onclick={() => { showCode = false; }} class="cursor-pointer rounded-md px-3 py-1.5 text-sm font-semibold text-muted hover:text-action focus-visible:outline-2 focus-visible:outline-action aria-pressed:bg-plate aria-pressed:text-action disabled:cursor-wait">Preview</button>
      <button type="button" disabled={!ready} aria-pressed={showCode} onclick={() => { showCode = true; }} class="cursor-pointer rounded-md px-3 py-1.5 text-sm font-semibold text-muted hover:text-action focus-visible:outline-2 focus-visible:outline-action aria-pressed:bg-plate aria-pressed:text-action disabled:cursor-wait">Rust</button>
    </div>
    {#if running && !showCode}
      <button type="button" onclick={() => { running = false; }} class="cursor-pointer rounded-md px-2 py-1 text-sm text-muted hover:text-action focus-visible:outline-2 focus-visible:outline-action">Stop preview</button>
    {:else if showCode}
      <button type="button" onclick={copy} class="cursor-pointer rounded-md border border-line px-2 py-1 text-sm hover:text-action focus-visible:outline-2 focus-visible:outline-action">{copyStatus === 'Copied' ? 'Copied' : 'Copy Rust'}</button>
    {/if}
  </div>
  <div hidden={showCode}>
    {#if running}
      <iframe src={'/gallery/?component=' + component.slug} title={component.name + ' interactive preview'} class="block h-70 w-full border-0 bg-[#f7f8fa]"></iframe>
    {:else}
      <div class="relative grid h-70 place-items-center overflow-hidden bg-[#f7f8fa]">
        <img class="absolute inset-0 h-full w-full object-contain" src={'/assets/previews/' + component.slug + '.webp'} alt={component.name + ' example'} width="620" height="280">
        {#if __HAS_GALLERY__}
          <button type="button" disabled={!ready} onclick={() => { running = true; }} class="absolute right-3 bottom-3 cursor-pointer rounded-lg bg-action px-3.5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-action disabled:cursor-wait disabled:opacity-70">Run preview <span aria-hidden="true">▶</span></button>
        {/if}
      </div>
    {/if}
  </div>
  <div hidden={!showCode}>
    <pre class="overflow-auto bg-[#211e35] p-5 text-sm leading-relaxed text-[#f1ecff]"><code>{component.code}</code></pre>
    <p class="sr-only" role="status">{copyStatus}</p>
  </div>
</section>
