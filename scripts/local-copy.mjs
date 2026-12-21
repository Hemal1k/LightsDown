/**
 * Puts the built extension (dist/) into release/ – the folder the browser loads with "Load unpacked". The old content
 * is replaced, so release/ always holds the current version. Run: npm run build && npm run local
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const TARGET = join(ROOT, 'release');

if (!existsSync(join(DIST, 'manifest.json'))) throw new Error('dist/ is empty: run npm run build first.');
mkdirSync(TARGET, { recursive: true });
// empty the folder itself (not delete it), so a browser that loaded it keeps the same path
for (const name of readdirSync(TARGET)) rmSync(join(TARGET, name), { recursive: true, force: true });
cpSync(DIST, TARGET, { recursive: true });
console.log(`release/ = dist/ (${readdirSync(TARGET).length} items)`);
