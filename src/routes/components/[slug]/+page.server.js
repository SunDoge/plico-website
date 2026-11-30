import { error } from '@sveltejs/kit';
import highlighter from 'highlight.js/lib/core';
import rust from 'highlight.js/lib/languages/rust';
import { components, families } from '../../../lib/catalog.js';

highlighter.registerLanguage('rust', rust);
const highlight = (code) => highlighter.highlight(code, { language: 'rust' }).value;
export function entries() {
  return components.map(({ slug }) => ({ slug }));
}

export function load({ params }) {
  const index = components.findIndex(({ slug }) => slug === params.slug);
  if (index < 0) error(404, 'Component not found');
  const component = components[index];
  const code = __COMPONENT_SOURCE__[component.slug];
  if (!code) error(500, 'Missing component source');
  const family = families.find(({ components: items }) => items.includes(component));
  const imports = code.match(/^(?:use\s+[^;]+;\n?)+/m)?.[0].trimEnd() ?? '';
  return {
    component: {
      ...component, code, imports,
      codeHtml: highlight(code.trimEnd()),
      importHtml: highlight(imports),
      family: { name: family.name, slug: family.slug },
    },
    previous: components[index - 1],
    next: components[index + 1],
  };
}
