<script>
  import ComponentNav from '../../lib/ComponentNav.svelte';
  import { families } from '../../lib/catalog.js';
</script>

<svelte:head><title>Components · Plico</title></svelte:head>

<main class="mx-auto grid w-[calc(100%-2rem)] max-w-300 gap-8 py-9 sm:w-[calc(100%-5rem)] lg:grid-cols-[11rem_minmax(0,1fr)]">
  <ComponentNav />
  <div>
    <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Components</h1>
    <p class="mt-3 text-base text-muted">Explore Plico components, run the actual Rust previews and inspect their source.</p>
    {#each families as family (family.slug)}
      <section id={family.slug} class="mt-9 scroll-mt-5">
        <h2 class="mb-3 text-xl font-bold tracking-tight">{family.name}</h2>
        <div class="grid gap-3 sm:grid-cols-2">
          {#each family.components as item (item.slug)}
            <a class="relative rounded-xl border border-line bg-white p-4 hover:border-action/45 hover:bg-plate/30" href={'/components/' + item.slug + '/'}>
              <h3 class="pr-5 font-semibold">{item.name}</h3>
              <p class="mt-1 text-sm text-muted">{item.description}</p>
              <span aria-hidden="true" class="absolute top-4 right-4 text-action">↗</span>
            </a>
          {/each}
        </div>
      </section>
    {/each}
  </div>
</main>
