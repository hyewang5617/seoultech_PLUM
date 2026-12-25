import { readdirSync, readFileSync, statSync, lstatSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slugs = ['avoid-trend-memes', 'still-ball-run', 'last-commute-of-humanity', 'runcookie', 'merge-blaster', 'tower-defense', 'tamago-war'];
const directory = path.join(root, 'assets', 'games');
const ffprobe = process.env.FFPROBE ?? 'ffprobe';
const errors = [];
const missing = [];
const fail = message => errors.push(message);
function inspect(file) {
  const result = spawnSync(ffprobe, ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file], { encoding: 'utf8', windowsHide: true });
  if (result.error || result.status !== 0) throw new Error(result.error?.message ?? result.stderr);
  return JSON.parse(result.stdout);
}
for (const slug of slugs) {
  const folder = path.join(directory, slug);
  try {
    if (!readdirSync(directory).includes(slug)) { missing.push(slug); continue; }
    if (lstatSync(folder).isSymbolicLink() || !statSync(folder).isDirectory()) throw new Error('Game folder must be a real directory');
    const meta = JSON.parse(readFileSync(path.join(folder, 'meta.json'), 'utf8'));
    if (meta.slug !== slug || typeof meta.title !== 'string' || !meta.title.trim()) throw new Error('Invalid slug/title');
    const { thumb, video, gif, shots } = meta.files;
    if (thumb !== 'thumb.webp' || (video !== 'preview.mp4' && video !== null) || (gif !== 'preview.gif' && gif !== null) || (!video && !gif)) throw new Error('Invalid thumbnail/preview paths');
    if (!Array.isArray(shots) || shots.length < 3 || shots.length > 5 || shots.some((name, i) => name !== `shot-${i + 1}.webp`)) throw new Error('Expected shot-1.webp through shot-3/4/5.webp');
    const expected = ['meta.json', thumb, video, gif, ...shots].filter(Boolean);
    for (const name of readdirSync(folder)) if (!expected.includes(name)) fail(`${slug}/${name}: unexpected file`);
    for (const name of expected) {
      const file = path.join(folder, name);
      if (lstatSync(file).isSymbolicLink() || !statSync(file).isFile()) throw new Error(`${name}: not a regular file`);
      const size = statSync(file).size;
      const limit = name.endsWith('.webp') ? 300_000 : name.endsWith('.mp4') ? 3_000_000 : name.endsWith('.gif') ? 2_000_000 : 5_000_000;
      if (size === 0 || size > limit) fail(`${slug}/${name}: invalid size ${size}/${limit}`);
      if (name === 'meta.json') continue;
      const info = inspect(file);
      const stream = info.streams.find(item => item.codec_type === 'video');
      if (!stream) throw new Error(`${name}: no image/video stream`);
      if (name.endsWith('.webp') && stream.codec_name !== 'webp') fail(`${slug}/${name}: expected WebP encoding`);
      if (name === thumb && (stream.width < 640 || stream.height < 400 || stream.width * 10 !== stream.height * 16)) fail(`${slug}/${name}: expected 16:10, at least 640x400`);
      if (name.endsWith('.mp4')) {
        if (info.streams.some(item => item.codec_type === 'audio')) fail(`${slug}/${name}: audio present`);
        if (stream.codec_name !== 'h264' || stream.pix_fmt !== 'yuv420p') fail(`${slug}/${name}: expected browser-compatible H.264 yuv420p`);
      }
      if (name === video || name === gif) {
        const seconds = Number(info.format.duration);
        if (!Number.isFinite(seconds) || seconds < 5 || seconds > 10.1) fail(`${slug}/${name}: expected 5–10 seconds, got ${seconds}`);
      }
    }
    console.log(`Checked ${slug}`);
  } catch (error) { fail(`${slug}: ${error.message}`); }
}
for (const entry of readdirSync(directory)) if (entry !== '.gitkeep' && !slugs.includes(entry)) fail(`Unexpected game folder/file: ${entry}`);
if (missing.length) console.log(`Pending capture (${missing.length}): ${missing.join(', ')}`);
if (process.argv.includes('--require-all') && missing.length) fail('All seven games are required');
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log('Available media meets AGENTS.md limits (decimal KB/MB).');
