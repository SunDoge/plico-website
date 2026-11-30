import { readFile, readdir } from 'node:fs/promises';

export async function readComponentExamples(directory) {
  const files = await readdir(directory, { withFileTypes: true });
  const examples = await Promise.all(files
    .filter((file) => file.isFile() && file.name.endsWith('.rs'))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(async ({ name: file }) => {
      const stem = file.slice(0, -3);
      if (!/^[a-z][a-z0-9]*(?:_[a-z][a-z0-9]*)*$/.test(stem)) {
        throw new Error(`Gallery preview filename must use snake_case: ${file}`);
      }
      const words = stem.split('_');
      const source = await readFile(new URL(file, directory), 'utf8');
      const header = source.match(/^(?:\/\/!.*(?:\r?\n|$))+/)?.[0] ?? '';
      return {
        slug: words.join('-'),
        name: words.map((word) => word[0].toUpperCase() + word.slice(1)).join(' '),
        description: header.match(/^\/\/![ \t]+([^@\s].*)/m)?.[1],
        family: header.match(/^\/\/![ \t]+@family[ \t]+([A-Za-z][A-Za-z ]*)/m)?.[1].trim(),
        tallPreview: /^\/\/![ \t]+@tall[ \t]*$/m.test(header),
        source,
      };
    }));
  if (!examples.length) throw new Error(`No Gallery examples found in ${directory}`);
  return examples;
}
