import {createCanvas, GlobalFonts} from '@napi-rs/canvas';
import {spawn, execFileSync} from 'node:child_process';
import {once} from 'node:events';
import {mkdir} from 'node:fs/promises';
import {dirname} from 'node:path';
import '../lib/motion.js';
import '../creators/index.js';

for (const file of Motion.files()) await import('../' + file);
export const library = Motion;

export function registerFont(path = process.env.MOTION_FONT) {
  if (!path && process.platform === 'darwin') {
    // Some macOS releases install PingFang in a versioned system asset folder.
    try {
      path = execFileSync('fc-match', ['-f','%{file}', 'PingFang SC'],
        {encoding:'utf8', stdio:['ignore','pipe','ignore']}).trim();
    } catch { /* use system fonts */ }
  }
  if (path && !GlobalFonts.registerFromPath(path, 'PingFang SC'))
    throw new Error('无法读取字体 ' + path);
}
registerFont();

export function surface(width = 960) {
  if (!Number.isInteger(width) || width < 160 || width > 3840 || width % 32)
    throw new Error('宽度需要是 32 的倍数，范围 160 到 3840');
  const canvas = createCanvas(width, width * 9 / 16);
  return {canvas, ctx: canvas.getContext('2d')};
}

// Pipe frames at an exact timebase. No screen capture, browser, or audio required.
export async function encode({file, width, height, fps, frames, paint, args, force = false}) {
  await mkdir(dirname(file), {recursive:true});
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  const ff = spawn('ffmpeg', [
    '-hide_banner','-loglevel','error',force ? '-y' : '-n',
    '-f','rawvideo','-pixel_format','rgba','-video_size',width+'x'+height,
    '-framerate',String(fps),'-i','pipe:0','-an',
    ...(args || ['-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart']),
    file
  ], {stdio:['pipe','ignore','inherit']});
  let error;
  ff.on('error', e => { error = e; });
  ff.stdin.on('error', e => { error ||= e; });
  const done = new Promise(resolve => ff.once('close', resolve));
  try {
    for (let i=0; i<frames && !error; i++) {
      paint(ctx,i/fps,i);
      const bytes = Buffer.from(canvas.data());
      if (!ff.stdin.write(bytes)) await once(ff.stdin,'drain');
    }
  } catch (e) {
    error ||= e;
  } finally {
    ff.stdin.end();
  }
  const status = await done;
  if (error?.code === 'ENOENT') throw new Error('未找到 FFmpeg，请先安装并加入 PATH');
  if (error && error.code !== 'EPIPE') throw error;
  if (status !== 0 || error) throw new Error('FFmpeg 导出失败。若文件已存在，请换文件名或使用 --force');
}
