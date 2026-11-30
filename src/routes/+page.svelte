<script>
  import { families } from '../lib/catalog.js';
  import '../lib/site.css';
</script>

<svelte:head>
  <meta name="description" content="Explore the controls, layouts and rendering features of Plico, a Rust GUI framework.">
  <title>Plico · Rust GUI components</title>
  <link rel="icon" href="/assets/plico.svg" type="image/svg+xml">
</svelte:head>

  <header class="site-header shell">
    <a class="wordmark" href="./" aria-label="Plico home"><img src="./assets/plico.svg" alt="" width="27" height="27">Plico</a>
    <nav aria-label="Main navigation">
      <a href="#components">Components</a>
      <a href="https://github.com/SunDoge/plico">GitHub <span aria-hidden="true">↗</span></a>
    </nav>
  </header>

  <main>
    <section class="hero shell" aria-labelledby="title">
      <div class="intro">
        <p class="eyebrow"><span></span> RUST GUI FRAMEWORK</p>
        <h1 id="title">Build interfaces<br>in plain Rust.</h1>
        <p class="lede">Compose a dialog, wire a table or animate a view with the same Plico components that power the gallery.</p>
        <div class="actions">
          <a class="button primary" href="#components">Browse components <span aria-hidden="true">↓</span></a>
          {#if __HAS_GALLERY__}
            <a class="button secondary" href="./gallery/" rel="external">Run the gallery <span aria-hidden="true">↗</span></a>
          {/if}
        </div>
      </div>
      <figure class="preview">
        <div class="preview-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>Plico Gallery</span><span class="preview-type">COMPONENT KIT</span></div>
        <img src="./assets/component-kit.png" alt="Plico Gallery showing feedback controls, pagination and the scroll edge example." width="1280" height="850" fetchpriority="high">
      </figure>
    </section>

    <section class="catalog shell" id="components" aria-labelledby="catalog-title">
      <header class="catalog-header"><h2 id="catalog-title">Components</h2><p>Explore the Rust APIs behind the gallery.</p></header>
      <div class="catalog-grid">
        {#each families as family (family.name)}
          <a class="family" href={family.href}>
            <span class="tag">{family.tag}</span>
            <h3>{family.name}</h3>
            <p>{family.description}</p>
            <span class="arrow" aria-hidden="true">↗</span>
          </a>
        {/each}
      </div>
    </section>
  </main>
  <footer class="site-footer shell"><span>Plico</span><a href="https://github.com/SunDoge/plico">Source on GitHub <span aria-hidden="true">↗</span></a></footer>
