// A silent vertical trailer, assembled from live scene draws. No stills or footage.
import {encode, library, surface} from './engine.mjs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const width=1080, height=1920, fps=30, duration=21;
const file=fileURLToPath(new URL('../out/creator-motion-teaser.mp4',import.meta.url));
const sheet=fileURLToPath(new URL('../out/creator-motion-teaser-check.jpg',import.meta.url));
const green='#d8fd54',paper='#fbfaf4',ink='#111416',grey='#b2bab9';
const face="'PingFang SC','Noto Sans CJK SC','Microsoft YaHei',sans-serif";
const scratch=surface(1152);
const smooth=(v,a,b)=>{const q=Math.min(1,Math.max(0,(v-a)/(b-a)));return q*q*(3-2*q)};
const lerp=(x,y,q)=>x+(y-x)*q;
const beats=[0,2.85,6.15,9.85,13.4,16.9,21];
function type(c,s,x,y,size,color=paper,w=700,max=920,align='left'){
  c.save();c.translate(x,y);c.font=w+' '+size+'px '+face;c.textBaseline='middle';
  c.textAlign=align;c.fillStyle=color;c.scale(Math.min(1,max/Math.max(1,c.measureText(s).width)),1);
  c.fillText(s,0,0);c.restore();
}
function rectangle(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function brand(c,t){
  c.save();c.translate(81,173);c.transform(1,0,-.28,1,0,0);
  for(let i=0;i<3;i++)rectangle(c,18*i,-19+Math.sin(t*4-i)*3.5,12,39,green);
  c.restore();
  type(c,'Creator Motion',153,174,38,paper,700,350);
  type(c,'refvideo.com',954,174,33,grey,500,290,'right');
}
function headline(c,t,l1,l2,y=340,size=108){
  type(c,l1,71,y+26*(1-smooth(t,0,.33)),size,paper,800,904);
  type(c,l2,70,y+size+19+35*(1-smooth(t,.05,.46)),size,green,800,904);
}
function scene(c,id,t,x,y,w,changes={}){
  const item=library.scenes.get('xiaolin/'+id);
  const d=library.merge(item.data,changes);
  library.frame(scratch.ctx,item,Math.min(t,item.duration),d);
  c.drawImage(scratch.canvas,x,y,w,w*9/16);
}
function spiral(c,t,y,r){
  c.save();c.beginPath();c.arc(520,y,r,0,Math.PI*2);c.clip();
  const w=r*3.62;
  scene(c,'db17',t,520-w/2,y-w*9/32,w,{center:'36',ticket:'动效',symbol:'✦',accent:'#252b25'});
  c.restore();
  c.strokeStyle='#edffd98c';c.lineWidth=1.2;c.beginPath();c.arc(520,y,r+12,0,Math.PI*2);c.stroke();
}
function musicless(c,t){
  const i=beats.findIndex(v=>v>t)-1;
  const u=t-beats[i],span=beats[i+1]-beats[i],p=u/span;
  rectangle(c,0,0,width,height,ink);
  const halo=c.createRadialGradient(416,826,1,416,826,1062);
  halo.addColorStop(0,'#314241');halo.addColorStop(1,'#10121400');rectangle(c,0,0,width,height,halo);
  brand(c,t);
  if(i===0){
    headline(c,u,'36 个数据动效','全部开源');
    spiral(c,.8+.78*u,1012,407+20*smooth(u,0,1.42));
    type(c,'首期研究对象 · 小Lin说',73,1556,42,grey,500);
    type(c,'MIT',944,1556,48,green,700,192,'right');
  }else if(i===1){
    headline(c,u,'差距有多大？','一眼就看懂');
    const frame=Math.min(12,u*3.7);
    const zoom=1+.16*smooth(frame,8.3,11.8),w=1078*zoom;
    scene(c,'ln01',frame,540-w*.5,999-w*9/32,w,
      {labels:['第一场','第二场','第三场'],amounts:[42,108,1880],unit:'活动报名人数'});
    type(c,'三场活动，报名人数对比',74,1493,51,paper,600,845);
    type(c,'示例数据  /  面积比较',75,1584,34,grey,500);
  }else if(i===2){
    headline(c,u,'改一组数字','饼图跟着变',332,102);
    const step=smooth(u,.66,1.82),a=Math.round(24+24*step),b=78-a;
    const w=1740,h=w*9/16;
    c.save();c.beginPath();c.roundRect(75,540,891,808,36);c.clip();
    scene(c,'mk12',p*5.94,520-w*321/960,944-h*.495,w,{values:[a,b,16,6]});
    c.restore();
    [[a,'插画'],[b,'视频'],[16,'照片'],[6,'音效']].forEach(([n,name],j)=>{
      const x=75+j*224;type(c,name,x,1455,36,grey,500);
      type(c,n+'%',x,1541,69,j===0?green:paper,700,183);
    });
  }else if(i===3){
    type(c,'折线重排，柱形换轴',70,340+20*(1-smooth(u,0,.27)),86,green,800,904);
    scene(c,'mk24',p*5.24,-6+28*(1-smooth(u,0,.38)),470,1088);
    scene(c,'fx26',p*5.29,-10-28*(1-smooth(u,0,.38)),1094,1092);
  }else if(i===4){
    type(c,'地图推近，年表横移',70,340+20*(1-smooth(u,0,.27)),84,green,800,904);
    scene(c,'ln07',p*3.73,0,461,1080);
    scene(c,'ln05',p*2.74,0,1082,1080);
  }else{
    spiral(c,.93+.48*u,651,326+12*Math.sin(1.1*u));
    type(c,'MIT 开源',71,1109,118,green,800,900);
    type(c,'36 个可改数据的动效',74,1248,70,paper,700,897);
    rectangle(c,75,1347,880,2,'#a7b9af57');
    const y=1448+27*(1-smooth(u,.05,.55));
    type(c,'GitHub / refvideo/creator-motion',75,y,51,paper,600,877);
    type(c,'refvideo.com',74,1562,65,green,700);
  }
  const end=smooth(u,span-.16,span);
  if(i<5&&end>0)rectangle(c,0,0,width*end,height,green);
  if(i>0&&u<.17)rectangle(c,width*smooth(u,0,.17),0,width,height,green);
  for(let j=0;j<6;j++){
    const x=73+j*149;
    rectangle(c,x,1781,136,5,'#5e6666');
    rectangle(c,x,1781,136*(j<i?1:j===i?p:0),5,green);
  }
}
await encode({file,width,height,fps,frames:duration*fps,force:process.argv.includes('--force'),
  args:['-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart'],
  paint:musicless});
execFileSync('ffmpeg',['-v','error','-y','-i',file,'-vf',
  "select='eq(n,36)+eq(n,157)+eq(n,247)+eq(n,340)+eq(n,461)+eq(n,566)',scale=336:598,tile=3x2",
  '-frames:v','1','-q:v','2',sheet]);
console.log(file);
