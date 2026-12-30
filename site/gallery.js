'use strict';
const $ = id => document.getElementById(id);
const canvas = $('screen');
const ctx = canvas.getContext('2d');
const drafts = new Map();
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let scene, data, rows, playing = false, t = 0, last = 0;

function load(file) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = file;
    script.onload = resolve;
    script.onerror = () => reject(new Error('无法打开 ' + file + '，请解压完整仓库'));
    document.head.append(script);
  });
}
function play(state) {
  playing = state;
  last = performance.now();
  $('toggle').textContent = state ? '暂停' : '播放';
}
function paint(seconds) {
  if (!scene) return;
  t = Math.max(0,Math.min(scene.duration,seconds));
  Motion.frame(ctx,scene,t,data);
  $('time').textContent = t.toFixed(2)+' / '+scene.duration.toFixed(2)+'s';
  $('seek').value = t;
}
function tick(now) {
  if (playing && scene && !document.hidden) {
    const dt = Math.min(.12,Math.max(0,(now-last)/1000));
    paint((t+dt*Number($('speed').value))%scene.duration);
  }
  last = now;
  requestAnimationFrame(tick);
}
function report(s) { $('message').textContent = s; }
function json(d) { return JSON.stringify(d,null,2); }
function choose(o, scroll = true) {
  scene = o;
  $('empty').hidden = Boolean(o);
  $('stage').hidden = !o;
  if(!o) { play(false); return; }
  const creator = Motion.creators.get(o.owner);
  data = drafts.get(o.key) || structuredClone(o.data);
  $('title').textContent = o.title;
  $('tag').textContent = creator.name+'   /   '+o.group+'   /   '+o.id.toUpperCase();
  $('description').textContent = o.description;
  $('notes').href = creator.notes;
  $('source').href = 'creators/'+o.owner+'/'+o.source;
  $('seek').max = o.duration;
  $('data').value = json(data);
  $('command').textContent = 'npm ci\nnpm run render -- '+o.key+' --data '+o.id+'.json --out out/'+o.id+'.mp4';
  $('editor').hidden = true;
  $('edit').textContent='改数据';
  report('');
  for(const b of $('list').children){
    const active=b.dataset.key===o.key;
    b.setAttribute('aria-current',String(active));
    if(active && scroll && innerWidth>780){
      const r=b.getBoundingClientRect(), parent=$('list').getBoundingClientRect();
      if(r.top<parent.top||r.bottom>parent.bottom) $('list').scrollTop+=r.top-parent.top-(parent.height-r.height)/2;
    }
  }
  try { history.replaceState(null,'','#'+o.key); } catch { /* Some file viewers disable history. */ }
  play(!reduced);
  paint(reduced ? o.duration*.72 : 0);
}
function filter(preferred='') {
  const q=$('query').value.trim().toLowerCase();
  rows=Motion.list().filter(s=>
    (!$('creator').value||s.owner===$('creator').value) &&
    (!$('group').value||s.group===$('group').value) &&
    [s.title,s.key,s.group,s.description,Motion.creators.get(s.owner).name].join(' ').toLowerCase().includes(q));
  $('matches').textContent=rows.length+' 个镜头';
  $('list').replaceChildren(...rows.map(o=>{
    const button=document.createElement('button');
    button.dataset.key=o.key;
    const img=document.createElement('img');
    img.src='assets/'+o.key+'.webp';img.alt='';img.loading='lazy';
    const block=document.createElement('div'), title=document.createElement('b'), label=document.createElement('span');
    title.textContent=o.title;
    label.textContent=o.id.toUpperCase()+'   ·   '+o.group+'   ·   '+o.duration.toFixed(1)+'s';
    block.append(title,label);button.append(img,block);
    button.onclick=()=>{
      choose(o);
      if(innerWidth<=780) $('stage').scrollIntoView({block:'start'});
    };
    return button;
  }));
  $('list').scrollTop=0;
  choose(rows.find(s=>s.key===preferred) || rows[0]);
}
function step(delta) {
  if(scene) choose(rows[(rows.indexOf(scene)+rows.length+delta)%rows.length]);
}
function download(url,name) {
  const a=document.createElement('a');
  a.download=name;a.href=url;a.click();
}
function apply() {
  try {
    const next = Motion.merge(scene.data,JSON.parse($('data').value));
    // Draw offscreen first so a malformed data file cannot interrupt the current player.
    const probe=document.createElement('canvas');probe.width=480;probe.height=270;
    const c=probe.getContext('2d');
    for (const f of [0,.25,.55,.8,1]) Motion.frame(c,scene,scene.duration*f,next);
    data=next;drafts.set(scene.key,data);
    play(!reduced);paint(reduced? scene.duration*.72 : 0);
    report('已应用到当前镜头');
    return true;
  } catch(e) {report('请检查数据。'+e.message);return false;}
}
async function start() {
  for(const f of Motion.files()) await load(f);
  if (!Motion.list().length) throw new Error('模板加载失败');
  $('stats').textContent=Motion.creators.size+' 位博主  /  '+Motion.list().length+' 个模板';
  for(const m of Motion.creators.values()) $('creator').add(new Option(m.name,m.id));
  for(const g of new Set(Motion.list().map(s=>s.group))) $('group').add(new Option(g,g));
  $('creator').onchange=$('group').onchange=$('query').oninput=()=>filter();
  $('clear').onclick=()=>{$('creator').value=$('group').value=$('query').value='';filter()};
  $('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
  $('toggle').onclick=canvas.onclick=()=>play(!playing);
  $('replay').onclick=()=>{paint(0);play(true)};
  $('seek').oninput=()=>{play(false);paint(+$('seek').value)};
  $('edit').onclick=()=>{
    const ed=$('editor');ed.hidden=!ed.hidden;
    $('edit').textContent=ed.hidden?'改数据':'收起编辑';
    if (!ed.hidden) ed.scrollIntoView({block:'nearest'});
  };
  $('editor').onsubmit=e=>{e.preventDefault();apply()};
  $('reset').onclick=()=>{$('data').value=json(scene.data);apply()};
  $('save').onclick=()=>{
    if (!apply()) return;
    const url=URL.createObjectURL(new Blob([json(data)],{type:'application/json'}));
    download(url, scene.id+'.json');setTimeout(()=>URL.revokeObjectURL(url),5000);
  };
  $('still').onclick=()=>download(canvas.toDataURL('image/png'),scene.id+'-'+t.toFixed(2)+'.png');
  $('prompt').onclick=async()=>{
    const prompt='在 refvideo/creator-motion 仓库使用 '+scene.key+'（'+scene.title+'）。'+
      scene.description+'\n根据我的素材替换文字和数据，保持数组长度与单位一致。先给我一张关键帧预览，再用 npm run render -- '+scene.key+
      ' --data '+scene.id+'.json 导出无声 MP4。\n当前 JSON\n'+json(data);
    try { await navigator.clipboard.writeText(prompt);report('已复制模板编号、修改指令和当前数据'); }
    catch { window.prompt('复制这段文字给 AI',prompt); }
  };
  document.addEventListener('keydown',e=>{
    if(!scene||e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input,select,textarea'))return;
    if(e.key===' '&&!e.target.matches('button')){e.preventDefault();play(!playing)}
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();play(false);paint(t+(e.key==='ArrowLeft'?-1:1)/30);
    }
  });
  filter(location.hash.slice(1));
  requestAnimationFrame(tick);
}
start().catch(e=>{ $('matches').textContent=e.message; });
