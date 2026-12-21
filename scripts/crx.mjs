/**
 * Volitelně: zabalí dist/ do build/release/lightsdown-<verze>.crx přes balíček crx3.
 * Soukromý klíč leží MIMO projekt: %USERPROFILE%\.lightsdown\key.pem (jinou cestu lze zadat proměnnou
 * LIGHTSDOWN_KEY). Když neexistuje, crx3 ho vytvoří. Starý key.pem z kořene projektu se jednou zkopíruje,
 * ať zůstane stejné ID rozšíření. Klíč si zálohuj: určuje ID rozšíření.
 *
 * Pozn.: Chrome od verze 75 instaluje .crx mimo Chrome Web Store jen v režimu pro vývojáře
 * (chyba CRX_REQUIRED_PROOF_MISSING). Pro běžné použití je jednodušší „Načíst rozbalené“.
 */
import crx3 from 'crx3';
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const RELEASE = join(ROOT, 'build', 'release');
const KEY = process.env.LIGHTSDOWN_KEY || join(homedir(), '.lightsdown', 'key.pem');
const LEGACY_KEY = join(ROOT, 'key.pem');
mkdirSync(dirname(KEY), { recursive: true });
if (!existsSync(KEY) && existsSync(LEGACY_KEY)) {
  copyFileSync(LEGACY_KEY, KEY);
  console.log(`Klíč zkopírován do ${KEY}. Původní ${relative(ROOT, LEGACY_KEY)} můžeš z projektu smazat.`);
}

if (!existsSync(join(DIST, 'manifest.json'))) {
  console.error('dist/ neexistuje – nejdřív spusť npm run build.');
  process.exit(1);
}
const { version } = JSON.parse(readFileSync(join(DIST, 'manifest.json'), 'utf8'));
mkdirSync(RELEASE, { recursive: true });
const crxPath = join(RELEASE, `lightsdown-${version}.crx`);
const hadKey = existsSync(KEY);

await crx3([join(DIST, 'manifest.json')], { keyPath: KEY, crxPath });
console.log(relative(ROOT, crxPath));
console.log(hadKey ? `Použit klíč ${KEY}.` : `Vytvořen nový klíč ${KEY} – zálohuj ho.`);
