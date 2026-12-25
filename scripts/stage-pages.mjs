// Export only the compiled Vite site, never the repository or source documents.
import { mkdirSync, copyFileSync, readdirSync, lstatSync, existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'dist');
const output = path.resolve(process.argv[2] ?? '');
if (!process.argv[2] || existsSync(output)) throw new Error('Supply a new, nonexistent output directory (prefer a temporary directory)');
if (output === root || root.startsWith(output + path.sep) || output === source || output.startsWith(source + path.sep)) throw new Error('Unsafe output location');
if (!existsSync(path.join(source, 'index.html'))) throw new Error('Build the Vite application before staging');
const files = [];
const rootFiles = new Set(['index.html', 'plum-original.png', 'plum-pixel.png', 'favicon.png', 'robots.txt', '.nojekyll']);
const mediaTypes = new Set(['.js', '.css', '.png', '.webp', '.mp4', '.gif', '.svg', '.ico', '.woff', '.woff2', '.json']);
function inspect(relative = '') {
  const absolute = path.join(source, relative);
  const info = lstatSync(absolute);
  if (info.isSymbolicLink()) throw new Error(`Symlink forbidden: ${relative}`);
  if (info.isDirectory()) {
    if (relative && relative !== 'assets' && !relative.startsWith('assets/')) throw new Error(`Unexpected output folder: ${relative}`);
    for (const name of readdirSync(absolute)) inspect(relative ? `${relative}/${name}` : name);
    return;
  }
  if (!info.isFile() || info.size > 5_000_000) throw new Error(`Invalid public file: ${relative}`);
  if (!rootFiles.has(relative) && !(relative.startsWith('assets/') && mediaTypes.has(path.extname(relative)))) throw new Error(`Unexpected output file: ${relative}`);
  files.push(relative);
}
inspect();
for (const relative of files) {
  const target = path.join(output, relative);
  mkdirSync(path.dirname(target), { recursive: true });
  copyFileSync(path.join(source, relative), target);
}
writeFileSync(path.join(output, '.nojekyll'), '');
console.log(`Staged ${files.length} compiled public files; source, docs and scripts excluded.`);
