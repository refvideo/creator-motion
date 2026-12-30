/* Original Canvas illustrations. All numbers are editable examples. */
(() => {
  'use strict';
  const W = 960, H = 540, TAU = Math.PI * 2;
  const type = '"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
  const ink = '#172838', paper = '#fffefd', jade = '#139c82', blue = '#3451ad';
  const clamp = (v, a=0, b=1) => Math.min(b, Math.max(a, v));
  const mix = (a,b,f) => a + (b-a)*f;
  const ramp = (t,a,b) => clamp((t-a)/(b-a));
  const ease = (t,a,b) => { const u = ramp(t,a,b); return u*u*(3-2*u); };
  const mod = (v,m) => ((v%m)+m)%m;
  const noise = n => mod(43758.5453*Math.sin(n*11.47+3.521),1);
  const value = n => Number.isFinite(+n) ? +n : 0;
  const series = a => Array.isArray(a) && a.length ? a.map(value) : [0,0];
  const number = n => value(n).toLocaleString('en-US',{maximumFractionDigits:2});
  function nice(max) {
    const unit = 10**Math.floor(Math.log10(Math.max(0.001,max)/4));
    return Math.ceil(max/(unit*4))*unit*4 || 1;
  }
  function at(c, x, y, fn, sx=1, sy=sx, angle=0) {
    c.save(); c.translate(x,y); if (angle) c.rotate(angle); c.scale(sx,sy);
    fn(); c.restore();
  }
  function alpha(c,k,fn) {
    if (!(k>0)) return;
    c.save(); c.globalAlpha *= clamp(k); fn(); c.restore();
  }
  function shade(c,color,blur,y,fn) {
    c.save(); c.shadowColor=color; c.shadowBlur=blur; c.shadowOffsetY=y;
    fn(); c.restore();
  }
  function stops(g,cols) {
    cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s)); return g;
  }
  const fade = (c,x,y,u,v,...colors) => stops(c.createLinearGradient(x,y,u,v),colors);
  const glow = (c,x,y,r,...cols) => stops(c.createRadialGradient(x,y,0,x,y,r),cols);
  function label(c,s,x,y,px,col=ink,weight=600,width=900,align='center') {
    if (!px || width<=0) return;
    c.save(); c.font=(100*Math.round(weight/100))+' '+px+'px '+type; c.textBaseline='middle'; c.textAlign=align;
    c.fillStyle=col; c.fillText(String(s),x,y,width); c.restore();
  }
  function rect(c,x,y,w,h,col,r=0,edge=null,lw=1) {
    if (!(w>0 && h>0)) return;
    r=Math.min(r, w/2, h/2);
    c.beginPath();
    if (r) {
      c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r);
      c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath();
    } else c.rect(x,y,w,h);
    if (col) {c.fillStyle=col; c.fill();}
    if (edge) {c.strokeStyle=edge; c.lineWidth=lw; c.stroke();}
  }
  function dot(c,x,y,r,col,edge=null,lw=1) {
    c.beginPath(); c.arc(x,y,Math.max(0,r),0,TAU);
    if (col) {c.fillStyle=col; c.fill();}
    if (edge) {c.strokeStyle=edge; c.lineWidth=lw; c.stroke();}
  }
  function path(c,points,close=false) {
    c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if (close) c.closePath();
  }
  function line(c,points,col,w=1,dash=[]) {
    c.save(); path(c,points); c.strokeStyle=col; c.lineWidth=w;
    c.lineJoin='round'; c.lineCap='round'; c.setLineDash(dash); c.stroke(); c.restore();
  }
  function fill(c,points,col) {path(c,points,true);c.fillStyle=col;c.fill();}
  function clip(c,x,y,w,h,fn) {
    if (!(w>0&&h>0)) return;
    c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); fn(); c.restore();
  }
  function chart(c,x,y,w,h) {
    shade(c,'#00152e57',24,11,()=>rect(c,x,y,w,h,paper,12));
  }
  function tab(c,title,sub,x,y,w) {
    const h=sub?68:54;
    shade(c,'#10234142',13,5,()=>rect(c,x-w/2,y,w,h,fade(c,x-w/2,y,x+w/2,y+h,'#0bc48b','#226eaf','#3543a3'),7,'#ecfffa',2));
    label(c,title,x,y+25,27,'#fff',750,w-26);
    if(sub)label(c,sub,x,y+51,15,'#d4fff4',500,w-24);
  }
  function graph(c, x,y,w,h,max,unit,marks,axisRight=false) {
    for(let i=0;i<5;i++) {
      const yy=y+h*(1-i/4);
      line(c,[[x,yy],[x+w,yy]],i?'#e8edf0':'#d5dce4',1);
      label(c,number(max*i/4)+unit,axisRight?x+w+10:x-10,yy,15,'#677484',500,68,axisRight?'left':'right');
    }
    marks.forEach((m,i)=>{
      const xx=x+w*i/Math.max(1,marks.length-1);
      line(c,[[xx,y],[xx,y+h]],'#8fabb51f');
      label(c,m,xx,y+h+22,15,'#687483',500,Math.min(112,w/marks.length-4));
    });
  }
  function points(a,x,y,w,h,max) {
    return a.map((v,i)=>[x+w*i/Math.max(1,a.length-1),y+h-h*clamp(v/max)]);
  }
  function area(c,pts,y) {
    path(c,[[pts[0][0],y],...pts,[pts[pts.length-1][0],y]],true);
  }
  // Four geometric motifs reused on the illustrated stationery and project cards.
  function emblem(c,k,x,y,r,color) {
    at(c,x,y,()=>{
      switch(mod(k,4)){
        case 0:
          for(let i=0;i<4;i++) at(c,0,0,()=>rect(c,1,-17,14,14,color,4),1,1,i*Math.PI/2);
          break;
        case 1:
          line(c,[[-16,10],[0,-14],[16,10]],color,6);
          dot(c,0,10,5,color);break;
        case 2:
          dot(c,0,0,14,null,color,6);dot(c,0,0,4,color);break;
        default:
          for(let i=0;i<3;i++)rect(c,i*11-15,1-i*8,8,15+i*8,color,2);
      }
    },r/18);
  }
  function pass(c,x,y,w,h,col,k) {
    rect(c,x,y,w,h,col,7,'#fff4',1.4);
    rect(c,x+5,y+5,w-10,h-10,null,4,'#18293d68',2);
    for(let j=0;j<4;j++) line(c,[[x+12,y+13+j*5],[x+w*.34,y+13+j*5]],'#fff5',1.3);
    for(let j=0;j<11;j++)rect(c,x+w-46+j*3,y+12,1.2+j%2,h-24,'#15263866');
    dot(c,x+w*.54,y+h*.51,h*.388,null,'#21304954',2.5);
    emblem(c,k,x+w*.54,y+h*.5,h*.235,'#10203888');
    for(let j=0;j<5;j++)dot(c,x+14+j*8,y+h-15,2,'#12223577');
  }
  function desk(c,t,tone='dark') {
    const base=['#498d96','#6986a9','#8e788a','#c6a066','#65957d','#a0a3b5'];
    rect(c,0,0,W,H,'#3e575e');
    for(let j=-1;j<5;j++) for(let i=-1;i<6;i++) {
      const k=j*12+i+Math.floor(t*27/249);
      at(c,i*249-mod(t*27,249)+75,j*147+20+15*Math.sin(k),()=>{
        rect(c,-133,-72,284,151,'#05102386',6);
        pass(c,-140,-79,281,151,base[mod(k,base.length)],k);
      },1,1,.49*Math.sin(1.5+k*4));
    }
    rect(c,0,0,W,H,tone==='dark'?glow(c,480,238,655,'#09182dbb','#08101de8'):'#24344277');
  }
  function grid(c,t) {
    rect(c,0,0,W,H,glow(c,465,210,675,'#313238','#171922'));
    for(let i=0;i<38;i++) {
      const x=i*27-mod(4*t,27);
      line(c,[[x,0],[x,H]],'#ffffff0b',1);
    }
    for(let i=0;i<23;i++) {
      const y=i*27-mod(2*t,27);
      line(c,[[0,y],[W,y]],'#ffffff0b',1);
    }
  }
  Motion.add('xiaolin',{
    id:'db02', title:'双线差额填充', group:'柱形', duration:3,
    description:'先撤下说明卡，再按每个时点两条线的高差绘制竖条，交叉后换色。',
    data:{
      title:'工作室项目收支', unit:'千元', names:['到账','支出','差额'], steps:['签约','制作','交付'],
      months:['一月','二月','三月','四月','五月','六月'],
      incoming:[8,9,12,11,14,17,19,22,21,23,22,26,32,35,37,36,32,34,36,35,37,43,50,52,48,49,52,53,58,65],
      outgoing:[15,17,18,18,21,24,25,28,28,32,33,31,30,31,33,35,39,44,51,54,55,58,60,58,66,73,79,78,83,94]
    },
    draw(c,t,d) {
      desk(c,t); chart(c,115,48,730,443);
      const a=series(d.incoming), b=series(d.outgoing), n=Math.min(a.length,b.length);
      const max=nice(Math.max(...a,...b)), x=204,y=111,w=583,h=323;
      graph(c,x,y,w,h,max,d.unit,d.months);
      const p=points(a.slice(0,n),x,y,w,h,max), q=points(b.slice(0,n),x,y,w,h,max);
      const k=ease(t,1.35,1.89);
      alpha(c,k,()=>p.forEach(([u,v],i)=>line(c,[[u,v],[u,q[i][1]]],v>q[i][1]?'#e32343':'#253c59',clamp(150/n,2,8))));
      [p,q].forEach((arr,i)=>{
        const col=i?'#e17732':'#358bc5';
        line(c,arr,col,1.9);
        arr.forEach(([u,v])=>dot(c,u,v,3,i?'#f8b944':'#94d0f8',col));
      });
      rect(c,224,120,157,110,'#ffffffec',4,'#e8edf0');
      d.names.slice(0,3).forEach((s,i)=>alpha(c,i===2?k:1,()=>{
        const yy=144+31*i;
        line(c,[[240,yy],[268,yy]],['#358bc5','#e17732','#e32343'][i],i===2?7:3);
        if(i!==2)dot(c,254,yy,5,i?'#fab349':'#93d4ff');
        label(c,s,282,yy,17,ink,600,87,'left');
      }));
      alpha(c,1-ease(t,.04,.38),()=>{
        rect(c,115,48,730,443,'#101523ab',12);
        d.steps.slice(0,3).forEach((s,i)=>{
          const u=252+228*i;
          rect(c,u-99,174,198,141,fade(c,u-90,174,u+82,298,['#4f776b','#475772','#987045'][i],'#141d2c'),7,'#fff',2);
          emblem(c,i,u,222,25,'#fff');label(c,s,u,276,26,'#fff',700,170);
        });
      });
      tab(c,d.title,'',480,21,287);
    }
  });

  Motion.add('xiaolin',{
    id:'db03',title:'增长触顶',group:'结构',duration:6,
    description:'红线固定容量上限，弯箭头引出增长曲线，面积从左至右展开并在上限处截平。',
    data:{title:'存储上限',label:'素材用量',limit:80,unit:'GB',usage:[11,16,24,27,34,36,47,58,76,85,93]},
    draw(c,t,d){
      grid(c,t);
      const values=series(d.usage), max=Math.max(.001,value(d.limit)), top=206, h=H-top;
      const pts=points(values,0,top,W,h,max);
      const end=mix(0,957,ease(t,1.63,5.85));
      clip(c,0,top,end,h,()=>{
        area(c,pts,H); c.fillStyle=fade(c,0,top,0,H,'#fffefa','#babec6'); c.fill();
        line(c,pts,'#f9fafc',1.5);
        for(let j=0;j<7;j++)line(c,[[end-j*1.5,top],[end-j*1.5,H]],'#ffffff19',1);
      });
      rect(c,0,top-6,W,12,fade(c,0,0,W,0,'#a22a32','#f15256','#ab2230'));
      function write(s,x,y,size,start,span) {
        const chars=Array.from(String(s)), width=Math.min(span,chars.length*size*1.14), dx=width/Math.max(1,chars.length);
        chars.forEach((ch,i)=>alpha(c,ramp(t,start+.48*i/chars.length,start+.48*i/chars.length+.26),()=>{
          at(c,x+dx*(i+.5)-width*.5,y,()=>{c.transform(1,0,-.1,1,0,0);label(c,ch,0,0,size,paper,750,dx);});
        }));
      }
      write(d.title,480,139,56,.12,572);
      alpha(c,ease(t,.68,1.17),()=>label(c,number(max)+' '+d.unit,923,178,24,'#ffc8c6',600,165,'right'));
      at(c,219,282,()=>write(d.label,0,0,40,1.79,320),1,1,.067);
      const v=ramp(t,1.84,2.3), target=clamp(top+h*(1-clamp(values[Math.round((values.length-1)*.16)]/max))-8,350,507);
      c.save();c.beginPath();c.moveTo(192,316);c.quadraticCurveTo(141,357,149,target);
      c.strokeStyle='#fff634'; c.lineWidth=4; c.setLineDash([285*v+.001,320]); c.stroke();c.restore();
      alpha(c,ease(t,2.17,2.32),()=>line(c,[[130,target-17],[149,target],[167,target-20]],'#fff82f',4));
    }
  });

  function badge(c,x,y,s,side,k) {
    at(c,x,y,()=>{
      const color=['#1dc892','#d04457','#244778'][side];
      shade(c,'#14275030',12,5,()=>dot(c,0,0,94,fade(c,-58,-90,62,122,color,['#008461','#8c1d45','#14264b'][side])));
      label(c,s,0,-36,34,paper,750,155);
      if(side===0) {
        rect(c,-49,-1,98,63,'#dde6ff',5);
        rect(c,-49,-6,98,15,'#aab8f1',4);
        for(let j=0;j<3;j++)dot(c,-40+j*8,2,2.2,blue);
        line(c,[[-32,32],[-17,21],[4,44],[30,17]],'#565aca',5);
        dot(c,26,20,7,'#f4b644');
      } else if(side===1) {
        rect(c,-46,-9,92,72,'#dfebff',5);
        rect(c,-38,-2,76,54,'#6caaf0',2);
        dot(c,21,11,8,'#ffe58b');
        fill(c,[[-38,52],[-38,37],[-14,9],[2,32],[16,19],[38,45],[38,52]],'#284789');
      } else {
        for(let i=0;i<3;i++) {
          const a=(i-1)*35;
          rect(c,a-17,19-i*16,34,63+i*16,i===1?'#f9faff':'#8388ff',4);
          for(let j=0;j<3;j++)line(c,[[a-10,36-i*16+8*j],[a+9,36-i*16+8*j]],'#384882',2);
        }
        line(c,[[-50,16],[-17,-6],[2,3],[45,-30]],'#a6efef',4);
      }
    },k);
  }
  function seal(c,x,y,ok,k) {
    if(k<=0) return;
    at(c,x,y,()=>{
      dot(c,0,0,35,ok?'#8bda2e':'#fa5b7a','#241827',3);
      dot(c,0,0,29,null,'#39243b',1.5);
      const strokes=ok?[[[-15,0],[-5,11],[16,-11]]]:[[[-11,-11],[11,11]],[[11,-11],[-11,11]]];
      for(const a of strokes){line(c,a,'#222238',11);line(c,a,'#fffbd9',7);}
    },k);
  }
  Motion.add('xiaolin',{
    id:'db12',title:'直连变中转',group:'关系',duration:4.5,
    description:'把两端同步抬高，将原连线的中点向下拉出第三个节点，让内容沿新路径流动。',
    data:{left:'剪辑端',right:'发布端',middle:'审核',speed:103},
    draw(c,t,d){
      rect(c,0,0,W,H,glow(c,514,220,618,'#fff','#ebeceb'));
      for(let j=0;j<420;j++){const x=noise(j+4)*W, y=noise(j*9)*H;line(c,[[x,y],[x+14,y+7]],'#24354c08');}
      const top=237-80*ease(t,.94,1.3), u=ease(t,1.24,1.58), cy=mix(top,351,u);
      for(const dir of [-1,1]){
        const dx=dir*288,dy=top-cy, len=Math.hypot(dx,dy);
        at(c,480,cy,()=>{
          clip(c,0,-38,len,76,()=>{
            for(let r=0;r<2;r++)for(let i=-1;i<10;i++) {
              const x=i*48+mod((r?-1:1)*dir*t*value(d.speed)+r*24,48);
              const y=r===0?-31:7;
              rect(c,x,y,40,24,'#abf7aa',2,'#18b967',1.6);
              dot(c,x+20,y+12,8,'#24bd6c');
              fill(c,[[x+18,y+8],[x+24,y+12],[x+18,y+16]],'white');
              dot(c,x+5,y+12,2,'#1ab365');dot(c,x+35,y+12,2,'#1ab365');
            }
          });
        },1,1,Math.atan2(dy,dx));
        seal(c,480+dx/2,(top+cy)/2,true,u*.99);
      }
      badge(c,192,top,d.left,0,1);badge(c,768,top,d.right,1,1);
      seal(c,480,top,false,1.4*(1-u));
      if(u>0)badge(c,480,cy,d.middle,2,u*.93);
    }
  });

  Motion.add('xiaolin',{
    id:'db17',title:'双螺旋聚合',group:'结构',duration:3.125,
    description:'两队票券绕同一个圆心向内铺开，角度决定朝向，距离决定大小。',
    data:{center:'订阅',ticket:'体验券',symbol:'★',accent:'#4284bc',speed:1},
    draw(c,t,d){
      rect(c,0,0,W,H,fade(c,0,0,W,H,'#dddeda','#adafaf'));
      dot(c,810,67,325,'#f5f0ea58');
      for(let j=0;j<19;j++) line(c,[[52,112+j*12],[237+noise(j)*159,112+j*12]],'#263b5014',3,[7,3,16,2]);
      const speed=clamp(value(d.speed),.25,4);
      const head=t*speed*29;
      for(let j=0;j<Math.min(42,Math.ceil(head));j++) {
        const theta=-5.48+j*.204+mod(t*speed*2,.99999)*.204;
        const r=128*Math.exp(-.314*(theta+.4))*(1+.05*t);
        if(r>750)continue;
        const size=r/300*ease(head-j,0,.83);
        for(const sign of [1,-1])at(c,480+sign*r*Math.cos(theta),270+sign*r*Math.sin(theta),()=>{
          rect(c,-104,-51,216,126,'#4272999c',4);
          rect(c,-109,-63,218,126,'#f4f2ed',4,'#fff',3);
          rect(c,-102,-56,204,112,null,3,'#292d39',4);
          rect(c,-96,-50,192,100,null,2,'#3a3e49',1);
          for(let i=-7;i<=7;i++)line(c,[[-91,i*5-8],[86,i*5+5]],'#15182957',1);
          dot(c,2,0,43,'#252c3b','#fff',2);dot(c,2,0,37,null,'white',1);
          emblem(c,2,2,0,27,'#efeee8');
          for(const side of [-1,1]){
            dot(c,side*76,-25,18,'#232c39');label(c,d.symbol,side*76,-25,22,'white',700,31);
            label(c,d.ticket,side*71,24,15,'#121629',750,48);
          }
        },size,size,theta+.88+(sign===1?0:Math.PI));
      }
      dot(c,480,270,55,d.accent,'#ffffff7b',2);label(c,d.center,480,271,25,'white',700,92);
    }
  });

  Motion.add('xiaolin',{
    id:'db19',title:'单图展开对照',group:'柱形',duration:5,
    description:'左图标签由黄转红，整张图滑到一侧，再淡入柱形图并点亮第二个标签。',
    data:{
      left:'浏览量',right:'下单量',leftUnit:'千次',rightUnit:'笔',marks:['四月','五月','六月'],
      trend:[6,9,7,10,8,12,12,19,24,19,24,21,20,26,27,25,32,43,39,55,45,53,64,56,63,67,57,61,64,71,67,73,72],
      bars:[73,78,85,89,101,108,90,71,67,75,87,114,129,174,220,246,250,278,320,351,365,398,353,334,279,250,229,204]
    },
    draw(c,t,d){
      desk(c,t*2,'dusk');
      for(let i=0;i<2;i++)alpha(c,i?ease(t,1.81,2.34):1,()=>{
        const a=series(i?d.bars:d.trend),y=79,max=nice(Math.max(...a)),w=378,h=360;
        const x=i?492:239-221*ease(t,1.49,1.94);
        const k=ease(t,1+3.49*i,1.49+3.49*i);
        chart(c,x,57,450,423);
        graph(c,x+14,y,w,h,max,'',d.marks,true);
        const pts=points(a,x+14,y,w,h,max);
        if(i){
          const slot=w/a.length;
          pts.forEach((p,j)=>rect(c,x+14+slot*(j+.09),p[1],slot*.79,y+h-p[1],'#3f6d91'));
        }else {
          line(c,pts,'#566ac3',1.85);
          pts.forEach(([xx,yy])=>dot(c,xx,yy,2.8,'white','#566ac3'));
        }
        rect(c,x+16,76,165,113,fade(c,0,76,0,189,'#fffdd3','#e3e666'),9,'#ad8c64');
        alpha(c,k,()=>rect(c,x+16,76,165,113,fade(c,0,76,0,189,'#c9142b','#8c101b'),9));
        label(c,i?d.right:d.left,x+98,119,36,k>.5?paper:ink,750,143);
        label(c,i?d.rightUnit:d.leftUnit,x+98,163,17,k>.5?'#fcd8db':'#786a45',500,130);
      });
    }
  });

  // Match the movement of the reference points before changing the scale.
  function disc(c,d,i,x,y,r,tilt,squash,hidden=false) {
    const color=i===2?'#23191b':'#fff9bc';
    at(c,x,y,()=>{
      if(hidden) {
        dot(c,0,0,135,glow(c,0,0,135,'#fff9c7','#fff0a6','#f7d85700'));
      } else {
        const paint=[
          ['#d4402e','#92113c'],['#243ea2','#261f48'],['#fff1b2','#f4c239']
        ][i];
        shade(c,i===2?'#edbc6259':'#02051855',18,6,()=>dot(c,0,0,100,fade(c,-72,-88,80,93,...paint),'#ffffff82',.7));
        c.save();dot(c,0,0,99.8,null);c.clip();
        alpha(c,i===2?.155:.1,()=>{
          if(i===2) {
            for(let j=-2;j<=1;j++)for(let k=-2;k<2;k++)pass(c,j*76,k*58,74,54,'#edcd7e',k+j);
          } else {
            for(let j=-4;j<6;j++)line(c,[[-145,-52+j*27],[123,-126+j*27]],'#fff',11);
            for(let j=0;j<4;j++)emblem(c,i,-64+j*23,-48+(j%2)*20,10,'#fff');
          }
        });
        c.restore();
      }
      label(c,hidden?'? ? ?':number(d.amounts[i]),0,-22,50,color,850,145);
      label(c,d.labels[i],0,25,20,i===2?'#332329':'#fff',700,145);
      label(c,d.unit,0,51,10.5,i===2?'#64432c':'#f7dfea',500,146);
    },r/100*squash,r/100,tilt);
  }
  Motion.add('xiaolin',{
    id:'ln01',title:'量级拉远揭晓',group:'占比',duration:12,
    description:'先并列两个参照圆，侧转带出模糊金圆。镜头急退后按数量的平方根重设半径。',
    data:{labels:['单条输出','多端分发','批量生产'],amounts:[48,108,2700],unit:'每小时生成量（条）'},
    draw(c,t,d){
      desk(c,t);
      const first=ease(t,0,.65), turn=ease(t,4.69,6.09), rush=ease(t,7.82,8.09);
      const open=ease(t,7.98,8.37), settle=ease(t,8.08,12);
      const a=d.amounts.map(n=>Math.sqrt(Math.max(.0001,value(n))));
      const scale=clamp(a[0]/a[1],.5,.85), ratio=clamp(a[1]/a[2],.14,.35);
      const pan=340*turn,theta=turn*.095;
      const radius=mix(170,(310-33*settle)*ratio,rush);
      const right=mix(654-pan,251+8*settle,rush);
      const left=mix(mix(131,264,first)-pan*.47,right-radius*(scale+1)-8,rush);
      const turnX=1-.23*turn-.06*rush;
      disc(c,d,0,left,mix(mix(202,261,first)-89*turn,287,rush),radius*scale,theta,turnX);
      alpha(c,ramp(t,.6,.98),()=>disc(c,d,1,right,mix(230-11*turn,284,rush),radius,theta,turnX));
      alpha(c,turn*(1-open),()=>disc(c,d,2,mix(1258-535*turn,362,rush),279,mix(201,52,rush),theta,.82,true));
      alpha(c,open,()=>disc(c,d,2,mix(657,601,open)+7*settle,197+27*settle,
        mix(368,310,open)-33*settle,.1-.03*settle,.99));
    }
  });

  function shrink(c,from,to,a,sz,next,y){
    const A=Array.from(String(from)), B=Array.from(String(to));
    const oldW=Math.min(sz,406/Math.max(1,A.length)), newW=Math.min(next,406/Math.max(1,B.length));
    const taken=new Set();
    const pos=(i,n,w)=>(i-(n-1)*.5)*w;
    for(let j=0;j<B.length;j++){
      const k=A.findIndex((ch,i)=>ch===B[j]&&!taken.has(i));
      if(k>=0)taken.add(k);
      const end=pos(j,B.length,newW);
      alpha(c,k===-1?a:1,()=>label(c,B[j],mix(k<0?end:pos(k,A.length,oldW),end,a),y,
        mix(sz,next,a),'#eaffde',760,mix(oldW,newW,a)));
    }
    A.forEach((ch,i)=>{
      if(!taken.has(i))alpha(c,1-ramp(a,0,.6),()=>label(c,ch,pos(i,A.length,oldW),y+a*32,sz,'#eaffde',700,oldW));
    });
  }
  Motion.add('xiaolin',{
    id:'ln02',title:'全称缩成关键词',group:'数字',duration:7.416,
    description:'把共同的字移到下一组位置，其余字逐层淡出。缩写越短，字号越大。',
    data:{topic:'片段检索',name:'自动生成章节索引',short:'章节索引',key:'索引',note:'快捷入口'},
    draw(c,t,d){
      desk(c,t,'dusk');
      alpha(c,1-ease(t,1.27,1.78),()=>{
        rect(c,0,0,W,H,'#152121'); const pts=[];
        for(let i=-10;i<140;i++)pts.push([i*9-t*91,298+Math.sin(i*.21)*79+noise(i)*32+Math.cos(i*.55)*19]);
        line(c,pts,'#c8d5c6a4',6);
      });
      at(c,480,260+10*Math.sin(.92*t),()=>{
        const paint=fade(c,-237,-151,210,106,'#135448ee','#1c3861f5','#262152ef');
        shade(c,'#fef79799',24,0,()=>rect(c,-241,-149,482,298,paint,15,'#fff7b9',2));
        for(const sign of [-1,1])at(c,0,0,()=>{
          line(c,[[212,42],[212,117],[139,117]],'#c0eee3',1.5);
          line(c,[[18,-99],[94,-99]],'#b3eee9',1.2);
          dot(c,100,-99,3,'#b3eee9');
          for(let i=0;i<3;i++)dot(c,206-i*7,110-i*7,6+i*4,null,'#c0eee3aa',1.3);
          dot(c,212,38,2,'#c0eee3');
        },sign,1);
        emblem(c,0,0,-99,10,'#b4d8e9');
        label(c,d.topic,0,-55,31,'#d9effe',600,350);
        shade(c,'#85f694a8',15,0,()=>{
          if(t<4.42)shrink(c,d.name,d.short,ease(t,2.61,3.19),48,66,18);
          else shrink(c,d.short,d.key,ease(t,4.53,5),66,90,18);
        });
        label(c,d.note,151,82,18,'#b7d2df',650,134);
      });
    }
  });

  function rolls(c,t) {
    const colors=['#827683','#5f7697','#886671','#817d68','#5e8a90','#4b597d','#788785'];
    for(let i=0;i<16;i++){
      const k=Math.floor(t*1.24), x=i*80-mod(t*99.2,80)-80;
      const n=i+k,col=colors[mod(n,colors.length)];
      rect(c,x,0,81,H,fade(c,x,0,x+80,0,'#201e2b',col,'#aca3a1',col,'#151728'));
      alpha(c,.37,()=>{
        for(let j=-1;j<4;j++) {
          const y=mod(n*37,160)+j*176;
          emblem(c,n,x+41,y,22,'#172842');
          dot(c,x+41,y,30,null,'#13283a',2);
          for(let l=0;l<5;l++)rect(c,x+5,y+51+l*8,70,2,'#1c2536');
          rect(c,x,y+103,79,14,'#273456');
        }
      });
    }
  }
  function areaBoard(c,d,i,t,overlap=false) {
    const a=series(overlap?d.values:d.values[i]);
    const ceiling=nice(Math.max(...a,overlap?0:value(d.threshold)));
    const x=97,y=93,w=710,h=309;
    const pts=points(a,x,y,w,h,ceiling);
    chart(c,51,60,858,389);
    graph(c,x,y,w,h,ceiling,d.unit,d.marks,true);
    const u=overlap?ease(t,.31,.79):ease(t,4.77,5.21);
    const flow=overlap?1:ramp(t,0,2.32);
    const drawArea=(paint)=>{
      area(c,pts,y+h);c.fillStyle=paint;c.fill();
      line(c,pts,'#34597a95',1.3);
    };
    clip(c,x-1,y-2,flow*(w+5),h+4,()=>{
      drawArea(fade(c,0,y,0,y+h,'#427ca8','#afc8db','#ffffff80'));
      if(!overlap&&i===0) {
        const height=y+h-h*clamp(value(d.threshold)/ceiling);
        alpha(c,u,()=>{
          clip(c,0,y-1,W,height-y+1,()=>drawArea(fade(c,0,y,0,height,'#68285f','#be3a7e')));
          line(c,[[424,height],[819,height]],'#546273',1.5,[7,6]);
          label(c,number(d.threshold)+d.unit,412,height,29,'#872b67',730,170,'right');
        });
      }
    });
    if(overlap){
      const s=number(a[a.length-1])+d.unit;
      const print=(col)=>at(c,480,250,()=>label(c,s,0,0,278,col,890,581),1,1.14);
      alpha(c,u,()=>{
        drawArea(fade(c,0,y,0,y+h,'#7a185b','#eb438f','#fff3fa'));
        print('#1e0991');
        c.save();area(c,pts,y+h);c.clip();
        print(fade(c,0,y+25,0,y+h,'#00a13a','#147b7b','#2411a3'));c.restore();
      });
    } else {
      rect(c,89,104,85,60,['#263b76','#0c967f','#522790','#be3147'][i],4);
      emblem(c,i,131,134,21,'#fff');
    }
    tab(c,overlap?d.title:d.labels[i],d.metric,480,19,overlap?349:328);
  }
  Motion.add('xiaolin',{
    id:'ln03',title:'面积图缩进四宫格',group:'折线',duration:12.584,
    description:'沿时间展开面积图，将超出阈值的部分染红，再把首图缩向左上方并依次补入三张图。',
    data:{
      labels:['移动端','桌面端','网页端','平板端'],metric:'月度活跃席位',unit:'席',threshold:135,
      marks:['一月','三月','五月','七月','九月','十一月'],
      values:[
        [16,18,15,25,33,41,42,46,45,51,67,94,105,101,109,111,122,125,148,147,154],
        [12,15,29,30,29,36,48,44,37,38,55,66,82,98,95,94,101,96,115,135,129],
        [25,29,25,31,44,61,72,81,75,71,63,58,54,52,79,94,102,96,99,112,120],
        [5,8,13,14,11,18,23,21,25,32,39,43,49,47,55,60,68,83,89,91,94]
      ]
    },
    draw(c,t,d){
      rolls(c,t);
      const k=ease(t,6.72,7.17);
      at(c,4*k,0,()=>areaBoard(c,d,0,t),1-k*.5);
      for(let i=1;i<4;i++){
        const u=t-[0,7.115,7.45,8.29][i];
        alpha(c,ramp(u,0,.085),()=>at(c,i===2?4:476,i===1?0:244,()=>areaBoard(c,d,i,u),.5));
      }
    }
  });
  Motion.add('xiaolin',{
    id:'ln04',title:'大数字与曲线叠色',group:'数字',duration:2.583,
    description:'将末项数值叠到原图上，用曲线下方的裁切区单独改变文字交叠部分的颜色。',
    data:{title:'单周交付量',metric:'较上季同期',unit:'%',marks:['周一','周二','周三','周四','周五','周六','周日'],values:[12,28,49,53,56,60,64,78,95,91,102,119,123,129,146,166,184]},
    draw(c,t,d){
      desk(c,t*1.6,'dusk');
      areaBoard(c,d,0,t,true);
    }
  });

  Motion.add('xiaolin',{
    id:'ln05',title:'三层版本年表',group:'时间',duration:2.75,
    description:'把版本和年份分成三排，沿透视斜线平移。中排卡片更大、移动更快。',
    data:{years:['2018','2019','2020','2021','2022','2023','2024','2025','2026'],events:['手写稿','云存档','共享链接','标注工具','协同编辑','智能提取','检索升级','批量生成','多端同步']},
    draw(c,t,d){
      const n=d.years.length;
      rect(c,0,0,W,H,fade(c,0,0,900,500,'#736760','#473834','#6d615a'));
      for(let j=-10;j<118;j++){
        const x=j*13-mod(t*61,13);
        line(c,[[x,0],[x-193,H]],'#ded1b420',2);
      }
      alpha(c,.36,()=>{
        for(let i=0;i<10;i++)for(let j=-1;j<6;j++) {
          const x=j*231-mod(t*84,231);
          label(c,d.years[mod(j+i+Math.floor(t*84/231),n)],x,i*65,54,'#160e0a',600);
        }
      });
      for(const row of [-1,1,0]){
        const s=row===0?1:.54, pitch=s*270;
        const offset=t*(row===0?109:83)+(row+2)*43;
        for(let i=-2;i<11;i++){
          const k=mod(i+3*row,n),x=i*pitch-offset;
          if(x< -208||x>W+190)continue;
          const y=246+row*178+.068*(x-480);
          at(c,x,y,()=>{
            const palette=[['#ab2b59','#ff935f'],['#0d447d','#3ca9cf'],['#217b52','#b9d475'],['#453384','#b35eab'],['#ad481e','#ffb438']];
            const colors=palette[k%palette.length];
            shade(c,'#1b0a0999',9,7,()=>rect(c,-108,-69,216,130,fade(c,-85,-65,74,67,...colors),3,'#ffffff50'));
            clip(c,-108,-69,216,130,()=>{
              for(let j=-1;j<5;j++)dot(c,-91+j*49,-71+j*23,49,null,'#ffffff2c',14);
              emblem(c,k,-16,-14,34,'#fff');
            });
            shade(c,'#26150289',8,6,()=>rect(c,-21,16,143,100,'#fff4a9',5));
            label(c,d.years[k],50,45,37,'#96332b',800,125);
            line(c,[[24,68],[76,68]],'#956333',1,[3,3]);
            label(c,d.events[k],50,91,18,'#54362a',700,125);
          },s*(.95+.15*x/W),s*(.93+.15*x/W),.065);
        }
      }
    }
  });

  Motion.add('xiaolin',{
    id:'ln06',title:'环绕多线对比图',group:'折线',duration:8.584,
    description:'图板、折线和标签使用同一组透视坐标。机位越过正面时，高亮最高的一条线。',
    data:{
      title:'各渠道累计试用',unit:'人',marks:['一月','三月','五月','七月','九月','十一月'],
      names:['邀请','推荐','搜索','活动','分享','直播'],
      values:[
        [53,65,78,91,116,122,149,147,186,227,250,244,268,291,352,359,399,446,471,548,605,653,711,728,845,982],
        [49,64,67,84,109,127,132,157,170,195,206,201,250,261,285,302,305,349,367,388,401,426,435,478,499,551],
        [35,47,66,71,78,92,119,145,166,181,189,226,243,245,267,288,295,302,322,341,359,380,383,405,438,453],
        [41,48,65,72,93,119,122,120,134,143,162,178,185,196,225,231,243,272,286,308,324,325,337,349,362,379],
        [18,41,39,48,63,83,94,91,110,116,124,136,141,139,167,192,215,226,231,239,270,277,284,289,311,314],
        [11,15,20,21,39,49,56,67,69,71,90,99,126,135,151,153,170,185,202,212,221,224,228,241,246,235]
      ]
    },
    draw(c,t,d){
      rect(c,0,0,W,H,fade(c,0,90,960,460,'#1c3149','#100d1d','#773521'));
      for(let i=0;i<8;i++){
        c.save();c.beginPath();
        c.moveTo(-50,170+i*40);c.bezierCurveTo(235,91+i*19,518,786,1050,140+i*72-26*t);
        c.strokeStyle='#ffcb7e1c';c.lineWidth=17;c.stroke();c.restore();
      }
      const pan=ease(t,1.94,3.1), dip=ease(t,6.22,7.38), punch=ease(t,2.62,3.12);
      const yaw=mix(-.145,.154,pan)*(1-dip),pitch=.2*dip;
      // A point and its two local tangents define the pose for text on the board.
      function project(u,v) {
        const x=u-435,y=v-219;
        const z=1/(1-yaw*x/435+pitch*y/219);
        return [480+x*z*(.916+.074*dip)-dip*y*.25-57*yaw/.154,263+y*z*(1-.21*dip)+dip*38];
      }
      function local(u,v,fn) {
        const a=project(u,v),b=project(u+1,v),q=project(u,v+1);
        c.save(); c.transform(b[0]-a[0],b[1]-a[1],q[0]-a[0],q[1]-a[1],a[0],a[1]);
        fn();c.restore();
      }
      shade(c,'#0b0d1b99',21,16,()=>fill(c,[project(0,0),project(870,0),project(870,438),project(0,438)],paper));
      const data=d.values.map(series),last=data.map(a=>a[a.length-1]),hero=last.indexOf(Math.max(...last));
      const max=Math.max(.01,Math.max(...data.flat())*1.05);
      const colors=['#203b61','#377151','#795a92','#ab3866','#197c88','#a08124'];
      for(let i=0;i<=5;i++){
        const y=387-i*61;
        line(c,[project(72,y),project(733,y)],'#bcc9d9',1,[3,4]);
        local(62,y,()=>label(c,String(Math.round(i*max/5)),0,0,14,'#7c8493',400,53,'right'));
      }
      d.marks.forEach((m,i)=>local(77+644*i/Math.max(1,d.marks.length-1),409,()=>label(c,m,0,0,14,'#6d7984',500,91)));
      local(153,40,()=>rect(c,-115,-28,230,56,fade(c,-100,-30,97,20,'#13928d','#6431a5'),5));
      local(153,40,()=>label(c,d.title,0,0,25,'#fff',740,200));
      const frameY=last.map(v=>387-305*v/max);
      const order=last.map((_,i)=>i).sort((a,b)=>last[b]-last[a]);
      let bottom=400;
      for(const i of order.slice().reverse()) {frameY[i]=Math.min(frameY[i],bottom-34);bottom=frameY[i];}
      data.forEach((a,i)=>{
        const col=colors[i%colors.length], lead=i===hero, pts=points(a,77,82,645,305,max);
        const nodes=pts.map(p=>project(...p));
        line(c,nodes,col,lead?2.5:1.65);
        nodes.forEach(([x,y])=>dot(c,x,y,lead?3.2:2.6,col,'#fff',1));
        const [x,y]=nodes[nodes.length-1];
        line(c,[[x,y],project(746,frameY[i])],col,1,[3,3]);
        local(794,frameY[i],()=>{
          rect(c,-48,lead?-22:-14,96,lead?44:28,col+'1d',4,col+'70',1);
          label(c,d.names[i],0,0,lead?22:16,col,740,86);
        });
        if(lead) {
          const xx=pts[pts.length-1];
          dot(c,x,y,6+3*punch,col,'#fff',1.5);
          alpha(c,punch,()=>local(xx[0]-16,Math.max(44,xx[1]-28),()=>{
            label(c,number(last[i])+d.unit,0,0,31,ink,850,212,'right');
          }));
        }
      });
    }
  });

  // Both land treatments share these hand-drawn coastal anchor points.
  const island=[
    [-330,43],[-315,12],[-290,-3],[-282,-22],[-250,-34],[-238,-59],[-226,-52],
    [-218,-95],[-190,-109],[-174,-136],[-129,-117],[-97,-135],[-54,-141],[-38,-126],
    [-27,-108],[-20,-71],[4,-107],[36,-122],[71,-143],[98,-119],[113,-89],
    [139,-96],[164,-108],[194,-84],[219,-79],[226,-58],[257,-51],[274,-23],[304,-28],
    [324,6],[304,24],[292,55],[245,66],[205,52],[181,73],[148,74],[128,89],[107,113],
    [75,132],[51,122],[22,151],[-9,122],[-36,124],[-65,105],[-85,89],[-122,93],
    [-145,68],[-189,58],[-202,87],[-225,57],[-249,81],[-271,51],[-297,74],[-325,72]
  ];
  function coast(pts) {
    const result=[];
    pts.forEach(([x,y],i)=>{
      const [u,v]=pts[(i+1)%pts.length];
      for(let j=0;j<7;j++) result.push([mix(x,u,j/7)+(noise(31*i+j)-.5)*7,mix(y,v,j/7)+(noise(113*i+j)-.5)*8]);
    });
    return result;
  }
  const shore=coast(island);
  const localIslands=[[-270,108,17],[-170,117,15],[-117,140,10],[52,160,14],[104,151,12],[283,-107,26],[315,-134,11],[-246,-115,12]];
  function terrain(c,flat) {
    const land=flat?'#efe8db':'#68876a';
    for(const [u,v,r] of localIslands)at(c,u,v,()=>{
      const pts=shore.filter((_,j)=>j%4===0).map(([x,y])=>[x/300*r,y/300*r]);
      fill(c,pts,land);
    },1,1,u/47);
    c.save(); path(c,shore,true); c.clip();
    rect(c,-356,-165,712,329,land);
    // Low-frequency woodland contours over a finer urban block pattern.
    for(let i=0;i<73;i++) {
      const x=noise(i+10)*640-320,y=noise(i+510)*300-150,r=9+noise(i+96)*32;
      if(y>30 && Math.abs(x)>90)continue;
      const pts=[];
      for(let j=0;j<17;j++){
        const a=j*TAU/17,s=r*(.58+.5*noise(i*129+j));
        pts.push([x+s*Math.cos(a),y+s*Math.sin(a)]);
      }
      fill(c,pts,flat?(i%2?'#b7c86d':'#839b56'):(i%2?'#183f32':'#31573f'));
    }
    for(let i=0;i<21;i++) {
      const x=noise(i*3+52)*560-280,y=noise(502+i*13)*208-91;
      at(c,x,y,()=>{
        for(let row=-3;row<=3;row++)for(let j=-4;j<=4;j++){
          const z=noise(j*141+row*97+i*657);
          rect(c,j*9,row*7,5+2*z,3+z*2,flat?['#ddd6c8','#ebe2cf','#f4e8d8'][mod(j+row,3)]:['#acaa8f','#786f61','#d1c2a9','#9e9686'][mod(j+row,4)]);
        }
      },1,1,i*.98);
    }
    for(let i=0;i<36;i++) {
      const x=noise(i*73)*630-315,y=noise(i*39+540)*260-130;
      c.beginPath();c.moveTo(x,y);
      c.quadraticCurveTo(x+noise(i*47)*121-60,y+44,x+112,y+157);
      c.strokeStyle=flat?'#fffefaef':'#e9d9b656';c.lineWidth=i%4===0?2:1.1;c.stroke();
    }
    const main=[[-333,48],[-257,13],[-191,31],[-116,24],[-106,46],[-33,67],[10,40],[124,23],[152,40],[225,29],[314,12]];
    line(c,main,flat?'#f6c471':'#d4ae73a0',4);
    line(c,main,flat?'#fffbee':'#ebe0b999',1.6);
    const river=[[-16,-115],[-24,-37],[33,-13],[14,16],[42,55],[29,74],[18,98],[25,145]];
    line(c,river,flat?'#2d6296':'#0b4b58',5);
    c.restore();
  }
  Motion.add('xiaolin',{
    id:'ln07',title:'海岸线对位叠化',group:'地图',duration:3.75,
    description:'两套矢量图共用海岸线，先把地貌换成街区底图，再向岛内推进。',
    data:{island:'青屿',locations:['西港','云岭','东湾'],zoom:1.38},
    draw(c,t,d){
      const k=ease(t,1.34,1.81), end=ease(t,1.95,3.75), scale=1+.041*t+end*(clamp(value(d.zoom),1,1.6)-1.1);
      rect(c,0,0,W,H,glow(c,474,250,593,'#318d88','#0d526d','#12344f'));
      for(let i=0;i<74;i++){
        const x=noise(i*78)*W,y=noise(42+i*9)*H;
        line(c,[[x,y],[x+7+noise(i+144)*51,y-2]],'#b5ebe51e',1.2);
      }
      alpha(c,k,()=>rect(c,0,0,W,H,glow(c,474,249,665,'#24477b','#112e58','#0d2246')));
      at(c,478+Math.sin(t*.81)*12,262-13*end,()=>{
        alpha(c,1-k,()=>{
          at(c,-24,-304,()=>terrain(c,false),1.7,.91,-.19);
          at(c,367,278,()=>terrain(c,false),1,.83,.64);
          line(c,shore.concat([shore[0]]),'#82cbc131',10);
          terrain(c,false);
        });
        alpha(c,k,()=>{
          terrain(c,true);
          for(const [i,x,y] of [[0,-190,27],[1,-63,-40],[2,169,38]]) {
            dot(c,x,y,5.5,'#e3743d','white',2);
            rect(c,x-32,y-35,64,24,'#133859ec',5);
            label(c,d.locations[i],x,y-23,14,'#fff',680,57);
          }
        });
        shade(c,'#0013289f',6,2,()=>label(c,d.island,-1,4,31,k>.62?'#15354e':'#fff',800,164));
      },scale);
    }
  });
})();
