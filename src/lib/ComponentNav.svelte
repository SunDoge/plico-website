<script>
  import { families } from './catalog.js';
  let { current = '' } = $props();
</script>

<nav aria-label="Component navigation" class="border-b border-line pb-5 lg:border-r lg:border-b-0 lg:pr-5">
  <a href="/components/" aria-current={current ? undefined : 'page'} class="mb-3 inline-flex rounded-md px-2 py-1.5 text-sm font-semibold text-action hover:bg-plate">All components</a>
  {#each families as family (family.slug)}
    <div class="mb-3">
      <div class="px-2 py-1 text-xs font-semibold text-muted">{family.name}</div>
      <ul class="flex flex-wrap gap-1 lg:flex-col">
        {#each family.components as item (item.slug)}
          <li><a href={'/components/' + item.slug + '/'} aria-current={current === item.slug ? 'page' : undefined} class="block rounded-md px-2 py-1.5 text-sm hover:bg-plate aria-[current=page]:bg-plate aria-[current=page]:font-semibold aria-[current=page]:text-action">{item.name}</a></li>
        {/each}
      </ul>
    </div>
  {/each}
</nav>
