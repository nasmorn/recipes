import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderMarkdown } from '../lib/markdown.mjs';

test('links: web and other recipes', () => {
  assert.equal(renderMarkdown('[Web](https://example.com/a)'), '<p><a href="https://example.com/a">Web</a></p>');
  assert.equal(renderMarkdown('Passt gut dazu: [Pita](pita.md)'), '<p>Passt gut dazu: <a href="pita.html">Pita</a></p>');
});
