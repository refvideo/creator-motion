// Generate every README preview from the public template code, never from reference footage.
import {galleryMarkdown} from './gallery.mjs';
import {library, encode, surface} from './engine.mjs';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));

const entries = library.list();
const only = new Set(process.argv.slice(2));
const selected = id => !only.size || only.has(id);
const gif = (colors=104) => ['-filter_complex_threads','2','-filter_complex',
  '[0:v]split[raw][pal];[pal]palettegen=max_colors='+colors+':stats_mode=full:reserve_transparent=1[p];[raw][p]paletteuse=dither=none:diff_mode=rectangle',
  '-loop','0','-threads','2'];
const posterAt = {db02:.86,db03:.96,ln01:.88,ln03:.91,sg01:.93,sg10:.81,fx30:.9,fx14:.52,mk05:.87,mk19:.27,mk12:.59};
for (const s of entries) {
  if (!selected(s.key)) continue;
  const path = 'assets/'+s.key;
  await mkdir('assets/'+s.owner,{recursive:true});
  const view = surface(640);
  library.frame(view.ctx,s,s.duration*(posterAt[s.id]??.74));
  await writeFile(path+'.webp',view.canvas.toBuffer('image/webp',82));
  const frames = Math.min(42,Math.ceil(s.duration*9));
  await encode({file:path+'.gif',width:352,height:198,fps:10,frames,args:gif(),force:true,
    paint(c,t,i) {
      library.frame(view.ctx,s,s.duration*i/frames);
      c.drawImage(view.canvas,0,0,352,198);
    }});
  console.log('preview',s.key);
}

if (selected('hero')) {
  const ids=['db02','mk12','sg01','fx35', 'mk19','sg10','db12','fx30'];
  const views=Array.from({length:4},()=>surface(640));
  await encode({file:'assets/preview.gif',width:896,height:508,fps:10,frames:80,args:gif(192),force:true,
    paint(c,t,i) {
      c.fillStyle='#151718';c.fillRect(0,0,896,508);
      views.forEach(({ctx,canvas},j)=>{
        const scene=library.scenes.get('xiaolin/'+ids[(i>=40?4:0)+j]);
        const progress = Math.min(1, (i%40)/38);
        library.frame(ctx,scene,progress*scene.duration);
        c.drawImage(canvas,(j%2)*452,Math.floor(j/2)*258,444,250);
      });
    }});
}

if (selected('readme')) {
  const readme=await readFile('README.md','utf8');
  const begin='<!-- gallery:start -->', end='<!-- gallery:end -->';
  if(!readme.includes(begin)||!readme.includes(end)) throw new Error('Missing README gallery markers');
  await writeFile('README.md',readme.split(begin)[0]+begin+'\n\n'+await galleryMarkdown(library)+'\n'+end+readme.split(end)[1]);
}
