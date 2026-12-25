// Export only public site files. Never publish the repository root as an artifact.
import { mkdirSync, copyFileSync, readdirSync, lstatSync, existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.resolve(process.argv[2] ?? '');
if (!process.argv[2] || existsSync(output)) throw new Error('Supply a new, nonexistent output directory (prefer a temporary directory)');
if (output === root || root.startsWith(output + path.sep)) throw new Error('Output cannot contain the repository');
const pages = ['index.html', 'intro.html', 'archive.html', 'newsletter.html', 'style.css', 'common.js', 'script.js', 'data.js'];
const logos = ['logo-white.svg', 'logo-black.svg', 'logo-pixel-white.png', 'logo-pixel-black.png', 'favicon.png'];
function copy(relative) {
  const source = path.join(root, relative);
  const stat = lstatSync(source);
  if (!stat.isFile() || stat.isSymbolicLink()) throw new Error(`Not a regular file: ${relative}`);
  if (stat.size > 5_000_000) throw new Error(`File exceeds 5 MB: ${relative}`);
  const target = path.join(output, relative);
  mkdirSync(path.dirname(target), { recursive: true });
  copyFileSync(source, target);
}
pages.forEach(copy);
if (existsSync(path.join(root, 'assets/favicon.svg'))) copy('assets/favicon.svg');
for (const name of logos) if (existsSync(path.join(root, 'assets/logo', name))) copy(`assets/logo/${name}`);
const slugs = ['avoid-trend-memes', 'still-ball-run', 'last-commute-of-humanity', 'runcookie', 'merge-blaster', 'tower-defense', 'tamago-war'];
for (const slug of slugs) {
  const relative = `assets/games/${slug}`;
  const folder = path.join(root, relative);
  if (!existsSync(folder)) continue;
  if (lstatSync(folder).isSymbolicLink()) throw new Error(`Symlink forbidden: ${relative}`);
  for (const name of readdirSync(folder)) {
    if (!/^(thumb\.webp|preview\.(mp4|gif)|shot-[1-5]\.webp|meta\.json)$/.test(name)) throw new Error(`Unexpected game file: ${relative}/${name}`);
    copy(`${relative}/${name}`);
  }
}
writeFileSync(path.join(output, '.nojekyll'), '');
console.log('Staged public pages, optimized logos and game media; docs, scripts and originals excluded.');
