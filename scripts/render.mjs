import {parseArgs} from 'node:util';
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {dirname, extname} from 'node:path';
import {library, surface, encode} from './engine.mjs';

const usage = `node scripts/render.mjs --list
node scripts/render.mjs xiaolin/db02 [--data file.json] [--out out/demo.mp4]
  --width 1920   16:9 width in pixels (multiple of 32)
  --fps 30       1–60, integer
  --dump         Print editable default JSON
  --at 1.5       Render one frame in seconds (PNG)
  --force        Allow replacing an existing output`;

async function main() {
  const {values:v,positionals} = parseArgs({
    allowPositionals:true,
    options: Object.fromEntries([
      ...['help','list','dump','force'].map(k => [k,{type:'boolean'}]),
      ...['out','data','width','fps','at'].map(k => [k,{type:'string'}])
    ])
  });
  if (v.help) return console.log(usage);
  if (v.list) {
    for (const s of library.list()) console.log(s.key, s.group, s.title, s.duration+'s');
    return;
  }
  const scene = library.scenes.get(positionals[0]);
  if (!scene || positionals.length!==1) throw new Error('请指定一个有效的模板编号。\n'+usage);
  if (v.dump) return console.log(JSON.stringify(scene.data,null,2));
  const data = library.merge(scene.data, v.data ? JSON.parse(await readFile(v.data,'utf8')) : {});
  const fps = Number(v.fps ?? 30), width = Number(v.width ?? 1920);
  const png = v.at !== undefined;
  const file = v.out || 'out/' + scene.key.replace('/','-') + (png?'.png':'.mp4');
  if (!Number.isInteger(fps) || fps<1 || fps>60) throw new Error('帧率应为 1 至 60 的整数');
  if (extname(file).toLowerCase() !== (png?'.png':'.mp4')) throw new Error('单帧使用 .png，视频使用 .mp4');
  const {canvas,ctx} = surface(width);
  if (png) {
    const t = Number(v.at);
    if (!Number.isFinite(t) || t < 0 || t>scene.duration) throw new Error('取帧时间超过模板时长');
    library.frame(ctx,scene,t,data);
    await mkdir(dirname(file),{recursive:true});
    await writeFile(file,canvas.toBuffer('image/png'),{flag:v.force?'w':'wx'});
  } else {
    await encode({file,width,height:canvas.height,fps,frames:Math.round(scene.duration*fps),
      paint:(c,t) => library.frame(c,scene,t,data), force:v.force});
  }
  console.log(file);
}
main().catch(e=>{ console.error(e.message); process.exitCode=1; });
