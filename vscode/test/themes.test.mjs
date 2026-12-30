import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { files } from '../build.mjs';

const root = join(import.meta.dirname, '..');
const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

test('the files are as build.mjs writes them', () => {
  assert.deepEqual(readdirSync(join(root, 'themes')).sort(), Object.keys(files).sort());
  for (const [name, text] of Object.entries(files)) assert.equal(readFileSync(join(root, 'themes', name), 'utf8'), text, `${name}: run "npm run build"`);
});

test('the extension lists every theme by its own name and kind', () => {
  const kinds = { dark: 'vs-dark', light: 'vs', hcDark: 'hc-black', hcLight: 'hc-light' };
  const listed = manifest.contributes.themes;
  assert.equal(listed.length, Object.keys(files).length);
  for (const { label, uiTheme, path } of listed) {
    const theme = JSON.parse(files[path.replace('./themes/', '')]);
    assert.equal(label, theme.name);
    assert.equal(uiTheme, kinds[theme.type]);
  }
  assert.ok(existsSync(join(root, manifest.icon)));
});

test('the licence is the one of the repository', () => {
  assert.equal(readFileSync(join(root, 'LICENSE'), 'utf8'), readFileSync(join(root, '../LICENSE'), 'utf8'));
});
