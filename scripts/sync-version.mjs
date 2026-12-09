import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const manifestPath = resolve(root, 'manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

const expectedJs = `dist/index.js?ver=${pkg.version}`;
if (manifest.version !== pkg.version || manifest.js !== expectedJs) {
  manifest.version = pkg.version;
  manifest.js = expectedJs;
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(`Synced manifest.json to version ${pkg.version}`);
} else {
  console.log(`manifest.json already synced to version ${pkg.version}`);
}
