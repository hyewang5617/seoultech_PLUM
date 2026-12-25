// Convert browser screenshots with capture timestamps to a silent source video.
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const [directory, timingFile, output, prefix = 'play-', binary = process.env.FFMPEG ?? 'ffmpeg'] = process.argv.slice(2);
if (!directory || !timingFile || !output) throw new Error('Usage: node scripts/frames-to-video.mjs FRAME_DIR TIMING_JSON OUTPUT.mp4 [PREFIX] [FFMPEG_PATH]');
if (existsSync(output)) throw new Error('Output already exists');
const timings = JSON.parse(readFileSync(timingFile, 'utf8'));
if (!Array.isArray(timings) || timings.length < 2) throw new Error('At least two timestamped frames required');
for (let i = 0; i < timings.length; i++) {
  if (!Number.isInteger(timings[i].i) || timings[i].i < 0 || !Number.isFinite(timings[i].at) || timings[i].at < 0 ||
    (i > 0 && timings[i].at <= timings[i - 1].at)) throw new Error('Invalid frame number or non-monotonic timestamp');
}
const quote = value => "'" + value.replaceAll('\\', '/').replaceAll("'", "'\\''") + "'";
const temp = mkdtempSync(path.join(tmpdir(), 'plum-frames-'));
try {
  const lines = ['ffconcat version 1.0'];
  timings.forEach((frame, index) => {
    lines.push(`file ${quote(path.resolve(directory, `${prefix}${String(frame.i).padStart(3, '0')}.jpg`))}`);
    // Last frame is held for one capture interval, without changing playback speed.
    const delta = index < timings.length - 1 ? timings[index + 1].at - frame.at : frame.at - timings[index - 1].at;
    lines.push(`duration ${(delta / 1000).toFixed(6)}`);
  });
  lines.push(lines.at(-2));
  const list = path.join(temp, 'frames.txt');
  writeFileSync(list, lines.join('\n') + '\n');
  const result = spawnSync(binary, ['-hide_banner', '-loglevel', 'error', '-n', '-f', 'concat', '-safe', '0', '-i', list,
    '-an', '-map_metadata', '-1', '-vf', 'fps=24,scale=iw:ih:out_range=tv', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-movflags', '+faststart', path.resolve(output)],
  { encoding: 'utf8', windowsHide: true });
  if (result.error || result.status !== 0) throw new Error(result.error?.message ?? result.stderr);
  console.log(`Saved silent source recording: ${timings.length} timestamped frames`);
} finally {
  if (path.dirname(path.resolve(temp)) !== path.resolve(tmpdir()) || !path.basename(temp).startsWith('plum-frames-')) throw new Error('Unexpected cleanup target');
  rmSync(temp, { recursive: true, force: true });
}
