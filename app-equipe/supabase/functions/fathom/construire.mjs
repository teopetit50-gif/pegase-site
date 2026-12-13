// Construit ce que la fonction fathom embarque, avant chaque déploiement :
//   lib.js        les fonctions de l'app (src/lib) qui lisent une fiche, une transcription et « La suite », en un fichier ;
//   consignes.js  les règles d'écriture de la skill compte-rendu (~/.claude/skills/compte-rendu), recopiées telles quelles.
// Usage : node supabase/functions/fathom/construire.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = path.dirname(fileURLToPath(import.meta.url));

await build({
  entryPoints: [path.join(ici, 'lib-source.js')],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  minify: true,
  outfile: path.join(ici, 'lib.js'),
  banner: { js: '// Construit par construire.mjs depuis src/lib : ne pas modifier à la main.' },
  // Les modules de src/lib n'ont pas d'effet de bord : ce qui n'est pas appelé (constantes du parcours, de la R2…) reste dehors.
  plugins: [{
    name: 'sans-effet-de-bord',
    setup(b) {
      b.onResolve({ filter: /^\.\.?\// }, async (args) => {
        if (args.pluginData === 'resolu') return undefined;
        const r = await b.resolve(args.path, { resolveDir: args.resolveDir, kind: args.kind, pluginData: 'resolu' });
        return r.errors.length ? undefined : { path: r.path, sideEffects: false };
      });
    },
  }],
  logLevel: 'warning',
});

const skill = path.join(os.homedir(), '.claude/skills/compte-rendu');
const lire = (f) => fs.readFileSync(path.join(skill, f), 'utf8');
const s = lire('SKILL.md');
const debut = s.indexOf('### 3. Écrire');
const fin = s.indexOf('### 4. Contrôler');
if (debut < 0 || fin < debut) throw new Error('SKILL.md : la partie « 3. Écrire » est introuvable.');
const ecrire = s.slice(debut, fin).replace(/\nÉcrire le texte dans un fichier[^\n]*\n/, '\n').trim();

// En gabarit (`…`), le texte reste lisible tel qu'il est écrit dans la skill.
const gabarit = (t) => '`' + t.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';

fs.writeFileSync(
  path.join(ici, 'consignes.js'),
  [
    '// Construit par construire.mjs depuis la skill compte-rendu (~/.claude/skills/compte-rendu) : ne pas modifier à la main.',
    `export const ECRIRE = ${gabarit(ecrire)};`,
    `export const FORMAT_R1 = ${gabarit(lire('references/format.md'))};`,
    `export const FORMAT_R2 = ${gabarit(lire('references/format-r2.md'))};`,
    '',
  ].join('\n'),
);
console.log('lib.js et consignes.js construits.');
