<script>
  let { component } = $props();
  let frame = $state();
  let attempt = $state(0);
  let status = $state('loading');
  const url = $derived('/gallery/?component=' + component.slug);

  $effect(() => {
    const preview = frame;
    if (!preview) return;
    const slowAfter = Date.now() + 12_000;
    const timer = window.setInterval(() => {
      const runtime = preview.contentWindow?.plico;
      const error = preview.contentDocument?.querySelector('#error');
      if (error && !error.hidden) {
        status = 'error';
      } else if (runtime?.frames > 0) {
        status = 'ready';
      } else {
        if (Date.now() >= slowAfter) status = 'slow';
        return;
      }
      window.clearInterval(timer);
    }, 100);
    return () => window.clearInterval(timer);
  });
</script>

<div class="overflow-hidden rounded-xl border border-line bg-white">
  <div class="flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3.5 py-2 text-xs sm:px-4" class:border-b={__HAS_GALLERY__} class:border-line={__HAS_GALLERY__}>
    <div role="status" class="flex items-center gap-2 font-medium text-muted">
      <span aria-hidden="true" class="size-1.5 rounded-full {status === 'ready' ? 'bg-emerald-600' : 'bg-action/40'}"></span>
      {#if !__HAS_GALLERY__}Live preview unavailable in this build
      {:else if status === 'ready'}Interactive preview
      {:else if status === 'error'}Preview could not load
      {:else if status === 'slow'}Still loading preview…
      {:else}Loading preview…{/if}
    </div>
    {#if __HAS_GALLERY__}
      <div class="flex items-center gap-3">
        {#if status === 'error' || status === 'slow'}
          <button type="button" onclick={() => { status = 'loading'; attempt += 1; }} class="cursor-pointer rounded-sm font-semibold text-action hover:underline focus-visible:outline-2 focus-visible:outline-action">Retry</button>
        {/if}
        <a href={url} target="_blank" rel="noopener external" class="font-semibold text-muted hover:text-action">Open Gallery <span aria-hidden="true">↗</span></a>
      </div>
    {/if}
  </div>
  {#if __HAS_GALLERY__}
    <div aria-busy={status === 'loading' || status === 'slow'} class="relative h-[calc(var(--preview-height)*var(--preview-scale))] overflow-hidden bg-[#f7f8fa] [--preview-scale:1] min-[360px]:[--preview-scale:1.08] sm:[--preview-scale:1.24] lg:[--preview-scale:1.45]" style:--preview-height={component.tallPreview ? '440px' : '280px'}>
      {#key attempt}
        <iframe bind:this={frame} src={url} title={component.name + ' interactive preview'} inert={status !== 'ready'} class="absolute top-0 left-0 block h-[var(--preview-height)] w-[calc(100%/var(--preview-scale))] origin-top-left border-0 [transform:scale(var(--preview-scale))]" class:opacity-0={status !== 'ready'}></iframe>
      {/key}
      {#if status === 'loading' || status === 'slow'}
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 grid place-items-center">
          <span class="size-5 rounded-full border-2 border-line border-t-action motion-safe:animate-spin"></span>
        </div>
      {/if}
    </div>
  {/if}
</div>
