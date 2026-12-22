import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist');
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
// Publish application assets only, excluding repository files and local data.
for (const entry of ['index.html', 'privacy.html', 'data-deletion.html',
  'manifest.webmanifest', 'version.json', 'robots.txt', 'sw.js', 'icons', 'assets', 'auth-providers.json']) {
  cpSync(join(root, entry), join(output, entry), { recursive: true });
}
console.log('Built RealWorld static assets in dist/');
