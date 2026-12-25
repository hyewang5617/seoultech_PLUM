// Node.js + ffmpeg/ffprobe only. Keep source recordings outside the repository.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, statSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const titles = {
  'avoid-trend-memes': '최신 밈 피하기',
  'still-ball-run': 'STILL BALL RUN!',
  'last-commute-of-humanity': '인간의 마지막 출근',
  runcookie: 'RunCookie',
  'merge-blaster': '머지 블래스터',
  'tower-defense': 'TowerDefense',
  'tamago-war': '타마고 대전쟁',
};
const args = process.argv.slice(2);
const opts = {};
const shots = [];
for (let i = 0; i < args.length; i += 2) {
  const key = args[i];
  if (!['--slug', '--video', '--shot', '--thumb', '--start', '--duration', '--ffmpeg', '--ffprobe'].includes(key) || !args[i + 1]) {
    throw new Error('Usage: node scripts/prepare-game-media.mjs --slug SLUG --video SOURCE --shot IMAGE (3–5 times) [--thumb IMAGE] [--start 0] [--duration 8] [--ffmpeg PATH] [--ffprobe PATH]');
  }
  if (key === '--shot') shots.push(path.resolve(args[i + 1]));
  else opts[key.slice(2)] = args[i + 1];
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = opts.slug;
if (!Object.hasOwn(titles, slug)) throw new Error('Unknown PLUMJAM slug');
if (shots.length < 3 || shots.length > 5) throw new Error('Supply 3–5 reviewed screenshots');
if (!opts.video) throw new Error('A source video is required');
const start = Number(opts.start ?? 0);
const duration = Number(opts.duration ?? 8);
if (!Number.isFinite(start) || start < 0 || !Number.isFinite(duration) || duration < 5 || duration > 10) throw new Error('Invalid start or duration (5–10 seconds)');
const ffmpeg = opts.ffmpeg ?? process.env.FFMPEG ?? 'ffmpeg';
const ffprobe = opts.ffprobe ?? process.env.FFPROBE ?? 'ffprobe';
function run(bin, params) {
  const result = spawnSync(bin, params, { encoding: 'utf8', windowsHide: true });
  if (result.error || result.status !== 0) throw new Error(result.error?.message ?? result.stderr);
  return result.stdout;
}
function probe(file) {
  return JSON.parse(run(ffprobe, ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]));
}
const source = path.resolve(opts.video);
const available = Number(probe(source).format.duration);
if (!Number.isFinite(available) || available - start < duration - 0.1) throw new Error('Source recording is too short; do not stretch gameplay');
const destination = path.join(root, 'assets', 'games', slug);
if (existsSync(destination)) throw new Error('Destination already exists; review existing media before replacing it');
const temp = mkdtempSync(path.join(tmpdir(), 'plum-encode-'));
try {
  const encodeImage = (input, name, width, height) => {
    const target = path.join(temp, name);
    for (const quality of [82, 72, 62, 50, 38]) {
      run(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-i', input,
        '-vf', `scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:color=0x17121f,setsar=1`,
        '-frames:v', '1', '-map_metadata', '-1', '-c:v', 'libwebp', '-quality', String(quality), target]);
      if (statSync(target).size <= 300_000) return;
    }
    throw new Error(`${name} exceeds 300 KB; nothing will be copied into assets`);
  };
  encodeImage(path.resolve(opts.thumb ?? shots[0]), 'thumb.webp', 640, 400);
  shots.forEach((shot, i) => encodeImage(shot, `shot-${i + 1}.webp`, 960, 600));
  const video = path.join(temp, 'preview.mp4');
  for (const crf of [24, 28, 32, 36]) {
    run(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(start), '-i', source,
      '-t', String(duration), '-map', '0:v:0', '-an', '-sn', '-dn', '-map_metadata', '-1',
      '-vf', 'fps=24,scale=960:600:force_original_aspect_ratio=decrease:out_range=tv,pad=960:600:(ow-iw)/2:(oh-ih)/2:color=0x17121f,setsar=1',
      '-c:v', 'libx264', '-crf', String(crf), '-preset', 'medium', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-movflags', '+faststart', video]);
    if (statSync(video).size <= 3_000_000) break;
  }
  if (statSync(video).size > 3_000_000) throw new Error('preview.mp4 exceeds 3 MB; nothing will be copied into assets');
  const result = probe(video);
  if (result.streams.some(stream => stream.codec_type === 'audio')) throw new Error('Audio stream present');
  if (Number(result.format.duration) < 5 || Number(result.format.duration) > 10.1) throw new Error('Output must be 5–10 seconds');
  writeFileSync(path.join(temp, 'meta.json'), JSON.stringify({ slug, title: titles[slug], files: {
    thumb: 'thumb.webp', video: 'preview.mp4', gif: null,
    shots: shots.map((_, i) => `shot-${i + 1}.webp`),
  } }, null, 2) + '\n');
  mkdirSync(path.dirname(destination), { recursive: true });
  // mkdtemp may live on another volume, so copy individual verified files.
  const { cpSync } = await import('node:fs');
  mkdirSync(destination);
  cpSync(temp, destination, { recursive: true });
  console.log(`Prepared ${slug}: thumbnail, ${shots.length} shots, silent ${result.format.duration}s MP4`);
} finally {
  if (path.dirname(path.resolve(temp)) !== path.resolve(tmpdir()) || !path.basename(temp).startsWith('plum-encode-')) throw new Error('Unexpected cleanup target');
  rmSync(temp, { recursive: true, force: true });
}
