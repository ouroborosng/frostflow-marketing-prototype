import fs from 'node:fs';
import path from 'node:path';

const SITES = [
  'gunmetal-athletic-touch-panel',
  'gunmetal-athletic-button-panel',
  'arctic-architectural-touch-panel',
  'arctic-architectural-button-panel',
  'thermal-biosync-touch-panel',
  'thermal-biosync-button-panel',
  'cinematic-elements-touch-panel',
  'cinematic-elements-button-panel'
];

const distDir = path.resolve('dist');
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

// Disable Jekyll processing on GitHub Pages; NO custom CNAME generated (uses native github.io domain)
fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

for (const slug of SITES) {
  const src = path.resolve('apps', slug);
  const dest = path.join(distDir, slug);
  fs.cpSync(src, dest, { recursive: true });
}

const portalIndex = path.resolve('apps', 'portal-index.html');
if (fs.existsSync(portalIndex)) {
  fs.copyFileSync(portalIndex, path.join(distDir, 'index.html'));
}

console.log('Assembled 8 standalone en-AU prototypes into ./dist for native GitHub Pages deployment.');
