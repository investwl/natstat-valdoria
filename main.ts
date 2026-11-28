// Hands the national-statistics site in to the grader.
//
// The site is this repository's app/ folder: plain static files (HTML, CSS, ES modules)
// that a browser opens at app/index.html with no build step and no network access. This
// program copies app/ and screenshots/ to the output directory and writes dossier.json,
// the summary the judge reads, using the kit's vendored make.fun library.
//
// Leave vendor/makefun-frontend.ts untouched: the scorer rebuilds the dossier with its own
// copy and compares the two byte for byte.
//
// Run it (outside the grader MAKEFUN_OUTPUT_DIR stands in for /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for /output: app/ plus screenshots/ plus dossier.json must fit.
const CAPS = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  app_max_files: 993,
  app_max_bytes: 16_777_216,
};

function copyTree(srcName, outName) {
  const src = join(repoRoot, srcName);
  if (!existsSync(src)) return false;
  const dest = join(outDir, outName);
  mkdirSync(dest, { recursive: true });
  cpSync(src, dest, { recursive: true });
  return true;
}

function handIn() {
  mkdirSync(outDir, { recursive: true });
  copyTree('app', 'app');
  copyTree('screenshots', 'screenshots');
  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  return dossier;
}

try {
  handIn();
  console.log(`Wrote ${outDir}/app, ${outDir}/screenshots and ${outDir}/dossier.json`);
} catch (err) {
  console.error(`hand-in failed: ${err.message}`);
  process.exit(1);
}