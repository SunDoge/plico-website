<script>
  import ComponentExample from '../../../lib/ComponentExample.svelte';
  import ComponentNav from '../../../lib/ComponentNav.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>{data.component.name} · Plico components</title>
  <meta name="description" content={data.component.description}>
</svelte:head>

<main class="mx-auto grid w-[calc(100%-2rem)] max-w-300 gap-8 py-9 sm:w-[calc(100%-5rem)] lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-11">
  <ComponentNav current={data.component.slug} />
  <article class="min-w-0 max-w-200">
    <a href="/components/" class="text-sm font-semibold text-action hover:underline">Components</a>
    <h1 class="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{data.component.name}</h1>
    <p class="mt-3 text-base text-muted">{data.component.description}</p>
    {#key data.component.slug}
      <ComponentExample component={data.component} />
    {/key}
    <section class="mt-8">
      <h2 class="text-2xl font-bold tracking-tight">Usage</h2>
      <p class="mt-2 text-muted">{data.component.usage}</p>
    </section>
    <nav aria-label="Component pages" class="mt-9 flex flex-wrap justify-between gap-3 border-t border-line pt-5 text-sm font-semibold text-action">
      {#if data.previous}<a href={'/components/' + data.previous.slug + '/'} class="hover:underline">← {data.previous.name}</a>{/if}
      {#if data.next}<a href={'/components/' + data.next.slug + '/'} class="ml-auto hover:underline">{data.next.name} →</a>{/if}
    </nav>
  </article>
</main>
