import { error } from '@sveltejs/kit';
import { components } from '../../../lib/catalog.js';

const source = import.meta.glob('../../../lib/examples/*.rs', {
  eager: true, query: '?raw', import: 'default',
});

export function entries() {
  return components.map(({ slug }) => ({ slug }));
}

export function load({ params }) {
  const index = components.findIndex(({ slug }) => slug === params.slug);
  if (index < 0) error(404, 'Component not found');
  const component = components[index];
  const file = component.slug.replaceAll('-', '_') + '.rs';
  const code = source['../../../lib/examples/' + file];
  if (!code) error(500, 'Missing component source');
  return {
    component: { ...component, code },
    previous: components[index - 1],
    next: components[index + 1],
  };
}
