import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const styles = ['gunmetal-athletic', 'arctic-architectural', 'thermal-biosync', 'cinematic-elements'];
const pages = ['index', 'why-cold', 'spaces', 'device', 'support', 'wellness-disclaimer', 'privacy'];

function read(site, path) {
  return readFileSync(new URL(`../apps/${site}/${path}`, import.meta.url), 'utf8');
}

// Compare the static layout, not copy, URLs, image descriptions or SVG drawing data.
function layout(site, page) {
  const html = read(site, `${page}.html`);
  assert.match(html, /href="\.\/assets\/layout\.css"/, `${site}/${page}: missing layout stylesheet`);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, `${site}/${page}: missing main content`);
  const blocks = /<(\/?(?:article|aside|section|header|nav|div|table|details|figure|img|h[1-6]))\b([^>]*)>/gi;
  return Array.from(main.matchAll(blocks), ([, tag, attrs]) => ({
    tag,
    classes: attrs.match(/class="([^"]*)"/)?.[1],
    style: attrs.match(/style="([^"]*)"/)?.[1],
  }));
}

test('Four structural layouts per page, one consistent layout per specification pair', () => {
  const shapes = new Map(pages.map(page => [page, new Set()]));
  for (const style of styles) {
    const planned = `${style}-touch-panel`;
    const current = `${style}-button-panel`;
    for (const file of ['assets/style.css', 'assets/layout.css']) {
      assert.equal(read(planned, file), read(current, file), `${style}: ${file} differs across specifications`);
    }
    for (const page of pages) {
      const blocks = layout(planned, page);
      assert.deepEqual(layout(current, page), blocks, `${style}/${page}: mismatched layout`);
      // Different colour tokens or class names alone do not make a new structure.
      shapes.get(page).add(blocks.map(block => block.tag).join(' '));
    }
  }
  for (const [page, layouts] of shapes) {
    assert.equal(layouts.size, styles.length, `${page}: two styles share the same structure`);
  }
});
