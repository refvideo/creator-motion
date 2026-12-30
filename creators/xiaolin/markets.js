/* Editable product-chart studies. Coordinates use a 960 × 540 design space. */
(() => {
  'use strict';
  const font = "'PingFang SC','Noto Sans CJK SC','Microsoft YaHei',sans-serif";
  const ink = '#142034', white = '#ffffff', blue = '#365ad5';
  const tau = 2 * Math.PI;
  const clamp = x => Math.max(0, Math.min(1, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  function ease(t, from, to) {
    const p = clamp((t - from) / (to - from));
    return p * p * (3 - 2 * p);
  }
  function noise(i) {
    const v = Math.sin(i * 35.2137 + 5.73) * 8516.32;
    return v - Math.floor(v);
  }
  function layer(c, opacity, draw) {
    if (opacity <= 0) return;
    c.save();
    c.globalAlpha *= clamp(opacity);
    draw();
    c.restore();
  }
  function gradient(c, x, y, X, Y, ...colors) {
    const g = c.createLinearGradient(x, y, X, Y);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }
  const vertical = (c, y, end, ...colors) => gradient(c, 0, y, 0, end, ...colors);
  function glow(c, color, size, draw) {
    c.save(); c.shadowColor = color; c.shadowBlur = size; draw(); c.restore();
  }
  function paint(c, fill, stroke, w = 1) {
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = w; c.stroke(); }
  }
  function box(c, x, y, w, h, r, fill, stroke, width) {
    r = Math.min(Math.abs(w) / 2, Math.abs(h) / 2, r);
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
    c.closePath(); paint(c, fill, stroke, width);
  }
  function path(c, points, stroke, width = 1, fill) {
    if (!points.length) return;
    c.beginPath(); c.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) c.lineTo(...points[i]);
    if (fill) c.closePath();
    paint(c, fill, stroke, width);
  }
  const line = (c, a, b, color, w) => path(c, [a, b], color, w);
  function dot(c, x, y, r, color) {
    c.beginPath(); c.arc(x, y, r, 0, tau); paint(c, color);
  }
  function label(c, value, x, y, size, color = ink, weight = 500, align = 'center', max = 900, slant = 0) {
    c.save(); c.translate(x, y); c.transform(1, 0, slant, 1, 0, 0);
    c.fillStyle = color;
    c.font = (Math.round(weight / 100) * 100) + ' ' + size.toFixed(2) + 'px ' + font;
    c.textAlign = align; c.textBaseline = 'middle';
    const str = String(value);
    const scale = Math.min(1, max / Math.max(1, c.measureText(str).width));
    c.scale(scale, 1); c.fillText(str, 0, 0); c.restore();
  }
  function arrow(c, a, b, color, width, head) {
    const theta = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const back = [b[0] - head * .65 * Math.cos(theta), b[1] - head * .65 * Math.sin(theta)];
    line(c, a, back, color, width);
    const tip = s => [b[0] - head * Math.cos(theta + s), b[1] - head * Math.sin(theta + s)];
    path(c, [tip(.46), b, tip(-.46)], null, 0, color);
  }

  // Patterned slips behind the foreground cards. No bitmap or font assets.
  function desk(c, t, warm = false) {
    const dark = warm ? '#1e1617' : '#101c29';
    c.fillStyle = vertical(c, 0, 540, dark, warm ? '#312522' : '#10262c', '#080d13');
    c.fillRect(0, 0, 960, 540);
    for (let i = 0; i < 17; i++) {
      layer(c, .09 + noise(i) * .13, () => {
        c.translate((i % 4) * 338 + noise(21 + i) * 122 - t * 12, Math.floor(i / 4) * 187 + 55 * noise(i + 3));
        c.rotate((noise(i + 5) - .5) * 1.6);
        const tone = warm ? '#deb98c' : '#99c2c9';
        box(c, -202, -91, 404, 182, 3, '#18212a', tone, 1.5);
        box(c, -194, -83, 388, 166, 3, null, tone, .7);
        for (let k = 0; k < 14; k++) {
          c.beginPath(); c.ellipse(36, 0, 75, 37, k * Math.PI / 14, 0, tau); paint(c, null, tone, .75);
        }
        for (let k = 0; k < 28; k++) {
          const x = -177 + k * 3.6;
          line(c, [x, -42], [x, 42], tone, noise(k) * 2.4 + .3);
        }
        for (let j = 0; j < 8; j++) line(c, [135, j * 7 + 11], [177, j * 7 + 11], tone, 1.4);
      });
    }
    const shade = c.createRadialGradient(490, 198, 22, 480, 250, 562);
    shade.addColorStop(0, '#00000003'); shade.addColorStop(1, '#00050d77');
    c.fillStyle = shade; c.fillRect(0, 0, 960, 540);
  }

  // Two layers of moving, connected points on a dark coordinate plane.
  function mesh(c, t, turn = 0) {
    c.fillStyle = vertical(c, 0, 540, '#050a0f', '#0a191f', '#050b10');
    c.fillRect(0, 0, 960, 540);
    c.save(); c.translate(480, 269); c.rotate(-turn * .3);
    for (let j = 0; j < 13; j++) {
      const row = [];
      for (let i = 0; i < 40; i++) {
        const n = i + 83 * j, x = i * 32 - 628 + Math.sin(t * .6 + n) * 11;
        const y = 31 + 53 * Math.sin(x * .008 + t * .41 + j * .13) + (j - 6) * 12 + noise(n) * 28;
        row.push([x, y]);
        dot(c, x, y, 1 + noise(n * 7) * 4, '#58bbc327');
        if (j % 3 === 0) line(c, [x, y], [x + 74, y - 21], '#54bbca28', .8);
      }
      path(c, row, '#4aa3ab40', .9);
    }
    for (let k = 0; k < 48; k++) {
      const a = k * tau / 48 + t * .11;
      const p = [225 * Math.cos(a), 224 * Math.sin(a) - 77];
      line(c, p, [221 * Math.cos(a + .62), 212 * Math.sin(a + .62) - 77], '#77b9c11f', .85);
      dot(c, ...p, 2, '#7ce0ed3b');
    }
    c.restore();
  }
  function tag(c, x, y, w, title, sub, warm = false, h = 73) {
    const bg = warm ? gradient(c, x, y, x + w, y, '#fff7d1', '#edd765')
      : gradient(c, x, y, x + w, y + h, '#329e98', '#415caa', '#7129b8');
    glow(c, '#050b1559', 12, () => box(c, x, y, w, h, 6, bg, '#ffffff65', 1));
    label(c, title, x + w / 2, y + h * (sub ? .39 : .5), h * .37, warm ? '#241d08' : white, 700, 'center', w - 28, -.09);
    if (sub) label(c, sub, x + w / 2, y + h * .76, h * .19, warm ? '#766128' : '#e6ebff', 500, 'center', w - 32);
  }
  function darkTile(c, x, y, w, h) {
    glow(c, '#fff5b451', 17, () => box(c, x, y, w, h, 8, '#060609e6', '#e5d697', 1.1));
    c.save(); c.setLineDash([1.5, 2.5]); box(c, x + 6, y + 6, w - 12, h - 12, 5, null, '#f6e49e91', .85); c.restore();
  }

  Motion.add('xiaolin', {
    id:'mk03', title:'旧值让位，新值点亮', group:'数字', duration:4.25,
    description:'把旧比例缩小移到右上，新数值发光，稍后补上变化幅度。',
    data:{title:'试用转化率', top:'试用人数', bottom:'访问人数', before:1840, after:2040, total:8000, unit:'人'},
    draw(c,t,d){
      desk(c,t,true);
      const p = ease(t,.65,.98), rate = n => 100 * n / Math.max(1,d.total);
      const delta = rate(d.after - d.before), dir = Math.sign(delta);
      darkTile(c,39,31,207,62); label(c,d.title,142,62,26,white,700,'center',176,-.08);
      for (let i=0;i<2;i++) {
        const y=133+i*139;
        darkTile(c,126,y,299,108);
        label(c,i?d.bottom:d.top,150,y+54,24,white,600,'left',105,-.08);
        const n=i?d.total:Math.round(lerp(d.before,d.after,p));
        glow(c,'#eafa942f',8,()=>label(c,n+d.unit,404,y+53,32,'#f3ffae',700,'right',134));
      }
      line(c,[103,256],[447,256],white,1.6);
      label(c,'=',487,255,48,white,700);
      layer(c,1-p*.32,()=>label(c,rate(d.before).toFixed(2)+'%',lerp(686,764,p),lerp(254,170,p),lerp(85,27,p),white,700,'center',lerp(312,135,p)));
      layer(c,p,()=>{
        glow(c,'#fff8adaa',20,()=>label(c,rate(d.after).toFixed(2)+'%',686,254,85,vertical(c,196,294,'#fffcdc','#f4ff96'),700,'center',308));
        if(dir)arrow(c,[872,254+dir*33],[872,254-dir*34],white,10,26);
      });
      layer(c,ease(t,2.39,2.76),()=>label(c,(delta>0?'+':'')+delta.toFixed(2)+' 个百分点',732,342,30,white,600,'center',296));
    }
  });

  Motion.add('xiaolin', {
    id:'mk05',title:'榜单推近与换行聚焦',group:'表格',duration:6,
    description:'按榜首定位放大整张表，再让黄色高亮条沿行距移动。',
    data:{title:'模板使用排行', left:'模板名称', right:'使用占比', focus:[0,2,1],
      rows:[['上新快报','新品预告',21.4],['一分钟入门','产品教学',17.8],['对比实验室','横向测评',14.6],['价格透视','成本拆解',12.2],['每周精选','内容合集',10.5],['灵感画板','作品展示',8.6],['用户来信','体验反馈',5.3],['实用小贴士','功能演示',4.3],['本月回顾','运营复盘',3.1],['幕后花絮','创作过程',2.2]]},
    draw(c,t,d){
      desk(c,t); const zoom=ease(t,2.43,3.96), shift=ease(t,4.76,5.44);
      const row=lerp(lerp(d.focus[0],d.focus[1],shift),d.focus[2],ease(t,5.55,5.93));
      c.save(); c.translate(440,16+t*11+zoom*39); c.scale(1+.53*zoom,1+.53*zoom);
      const height=50+d.rows.length*47;
      glow(c,'#00081966',14,()=>box(c,-156,0,312,height,7,'#fff'));
      c.save(); c.setLineDash([2,4]); box(c,-164,-8,328,height+16,10,null,'#ecfaffc2');c.restore();
      label(c,d.left,-136,22,12,'#546079',500,'left',155);
      label(c,d.right,134,22,12,'#546079',500,'right',77);
      line(c,[-141,37],[141,37],'#aab2bb',.7);
      layer(c,ease(t,3.64,4.13),()=>glow(c,'#806c2a45',7,()=>box(c,-147,39+47*row,294,42,2,gradient(c,-145,40,146,40,'#fffce0','#fff399'))));
      d.rows.forEach(([name,note,pct],i)=>{
        const y=60+i*47;
        label(c,name,-136,y-6,18,ink,700,'left',182,-.05);
        label(c,note,-136,y+11,10,'#6e7785',500,'left',166);
        label(c,Number(pct).toFixed(1)+'%',133,y,23,'#3d336e',700,'right',87,-.07);
      }); c.restore();
      tag(c,693,26,257,d.title,d.right,true);
    }
  });

  function sectors(c,d,draw){
    const total=d.values.reduce((sum,n)=>sum+Math.max(0,n),0)||1;
    let a=-tau/4;
    d.values.forEach((value,i)=>{
      const b=a+tau*Math.max(0,value)/total;
      draw(i,a,b,(a+b)*.5);
      a=b;
    });
  }
  function wedge(c,a,b,fill){
    c.beginPath(); c.moveTo(0,0); c.arc(0,0,184,a,b); c.closePath();
    paint(c,fill,'#ffffff70',.75);
  }
  function pill(c,name,x,y,w,h,fg,bg){
    box(c,x-w/2,y-h/2,w,h,3,bg,fg+'66',.9);
    label(c,name,x,y,h*.57,fg,650,'center',w-9,-.08);
  }
  Motion.add('xiaolin',{
    id:'mk06',title:'饼图依次突出来源',group:'占比',duration:3.75,
    description:'倾斜视角下保持扇区角度不变，背景褪色后让重点来源逐个亮起。',
    data:{title:'新用户从哪里来',sub:'按首次访问渠道统计',names:['搜索','分享','推荐','活动','社区','邮件','广告','直播','其他'],values:[36,22,12,8,6,5,4,3,4],focus:[0,1,2]},
    draw(c,t,d){
      desk(c,t,true);tag(c,42,222,274,d.title,d.sub);
      const x=634-5*t, r=ease(t,0,.66);
      c.save();c.translate(x,267);
      const skew=lerp(.10,.045,r);
      glow(c,'#00092899',20,()=>path(c,[[-254,-233],[-254,225],[264,225+skew*542],[264,-233-skew*542]],null,0,white));
      c.scale(1.08,1.165);
      const palette=['#4ba9ac','#b9b753','#48c5b4','#355967','#87853e','#338083','#6bafbd','#90c7bf','#47799a'];
      const gray=['#777','#aaa','#888','#404040','#ddd','#999','#666','#777','#909090'];
      const active=[['#fff2ae','#f0dc4d'],['#c9ebf9','#6bafcf'],['#f8bf93','#b97653']];
      sectors(c,d,(i,a,b,mid)=>{
        wedge(c,a,b,vertical(c,-181,175,palette[i%9],i%2?'#90af48':'#335882'));
        layer(c,ease(t,1,1.49),()=>wedge(c,a,b,gray[i%9]));
        const j=d.focus.indexOf(i);
        if(j<0||j>2)return;
        const start=[1,2.55,3.20][j];
        layer(c,ease(t,start,start+.44),()=>{
          wedge(c,a,b,vertical(c,-180,182,...active[j]));
          const dist=(b-a)<1?127:104;
          pill(c,d.names[i],Math.cos(mid)*dist,Math.sin(mid)*dist,68,35,'#191f26','#11172316');
        });
      });
      c.restore();
    }
  });

  Motion.add('xiaolin',{
    id:'mk12',title:'同一饼图三次换焦点',group:'占比',duration:6,
    description:'依次突出单项、两项合计和最大项，标签和扇区同步变色。',
    data:{title:'素材使用构成',sub:'按项目内引用次数统计',names:['插画','视频','照片','音效'],values:[48,30,16,6],focus:[1,0,2]},
    draw(c,t,d){
      desk(c,t);
      tag(c,616,212,328,d.title,d.sub,true,82);
      glow(c,'#00112277',17,()=>box(c,65,39,515,456,22,white));
      const stages=[1,ease(t,.41,.9),ease(t,2.42,2.89),ease(t,4.77,5.29)];
      const full=['#416ac2','#ebb60b','#32c5ac','#283e76'], muted=['#707174','#acacae','#838386','#cccdd1'];
      c.save();c.translate(321,267);
      stages.forEach((alpha,k)=>layer(c,alpha,()=>{
        sectors(c,d,(i,a,b)=>{
          let color=k?muted[i%4]:full[i%4];
          if(k===1&&i===d.focus[0])color=vertical(c,0,180,'#1478ce','#273d86');
          if(k>=2&&i===d.focus[1])color=vertical(c,-182,185,'#fbff16','#c7d12b');
          if(k===2&&i===d.focus[2])color=vertical(c,-180,0,'#ffda68','#ecab1f');
          wedge(c,a,b,color);
        });
        const positions=[[191,-140],[-187,142],[-183,-150],[-34,-201]];
        positions.forEach(([x,y],i)=>{
          const j=d.focus.indexOf(i);
          let fg=k?'#777777':['#224081','#846407','#146c63','#2d4074'][i];
          if(k===1&&j===0)fg='#153490';
          if(k>=2&&j===1)fg='#666819';
          if(k===2&&j===2)fg='#a86d15';
          pill(c,d.names[i]||'',x,y,i===0?92:80,i===0?49:36,fg,white);
          box(c,x-(i===0?46:40),y-(i===0?24.5:18),i===0?92:80,i===0?49:36,3,fg+'19');
        });
      }));
      c.restore();
    }
  });

  // Perspective projection for a card with two vertical edges of unequal length.
  function plane(x0,x1,top0,top1,bottom0,bottom1) {
    const ratio=(bottom0-top0)/(bottom1-top1);
    return (u,v)=>{
      const q=ratio*u/(1+(ratio-1)*u);
      return [lerp(x0,x1,q),lerp(lerp(top0,top1,q),lerp(bottom0,bottom1,q),v)];
    };
  }
  function panel(c,P,fill=white,stroke='#ffffffa3') {
    const points=[P(0,0),P(1,0),P(1,1),P(0,1)];
    glow(c,'#00071880',19,()=>path(c,points,stroke,1.25,fill));
  }
  function smoothLine(c,pts,color,width){
    c.beginPath(); c.moveTo(...pts[0]);
    for(let i=1;i<pts.length;i++){
      const [x0,y0]=pts[Math.max(0,i-2)], [x1,y1]=pts[i-1], [x2,y2]=pts[i], [x3,y3]=pts[Math.min(i+1,pts.length-1)];
      c.bezierCurveTo(x1+(x2-x0)/6,y1+(y2-y0)/6,x2-(x3-x1)/6,y2-(y3-y1)/6,x2,y2);
    }
    paint(c,null,color,width);
  }
  Motion.add('xiaolin',{
    id:'mk14',title:'期限曲线缓慢展平',group:'折线',duration:5,
    description:'投影线与端点共用同一个透视面，转动镜头时保持期限刻度对齐。',
    data:{title:'功能解锁曲线',sub:'首次使用后的累计比例',xAxis:'时间',yAxis:'解锁率',labels:['1时','6时','1天','2天','3天','5天','7天','14天','30天'],values:[7,18,29,41,53,63,72,81,88],early:3},
    draw(c,t,d){
      mesh(c,t);const r=t/5;
      const P=plane(143-39*r,930-80*r,16+7*r,-78+37*r,477,528-12*r);
      panel(c,P,'#00051448','#ecf6ff88');
      const pts=[], ceiling=Math.max(100,...d.values);
      line(c,P(.072,.085),P(.072,.838),'#deebff9e',1.25);
      line(c,P(.072,.838),P(.91,.838),'#deebff9e',1.25);
      d.values.forEach((n,i)=>{
        const u=.116+.733*i/Math.max(1,d.values.length-1);
        const p=P(u,.838-n/ceiling*.745);pts.push(p);
        c.save();c.setLineDash([3,4]);line(c,P(u,.129),P(u,.838),'#bbdee36f',1.1);c.restore();
        const [x,y]=P(u,.838);
        box(c,x-2.2,y-8,4.4,12,.8,white);
        label(c,d.labels[i],x,y+24,16+u*6,white,600,'center',i<3?39:60);
      });
      smoothLine(c,pts,white,3);
      pts.forEach(([x,y],i)=>{
        const color=i<d.early?'#f5f581':'#64bdff';
        glow(c,color+'84',9,()=>dot(c,x,y,6.3+i*.18,color));
      });
      label(c,d.yAxis,...P(.078,.047),19,white,600,'center',90,-.1);
      label(c,d.xAxis,...P(.94,.835),21,white,600,'center',64,-.1);
      const [cx,cy]=P(.75,.71);
      box(c,cx-105,cy-43,210,86,6,'#000709bd','#e4f6ff68');
      label(c,d.title,cx,cy-9,28,white,700,'center',190,-.12);
      label(c,d.sub,cx,cy+22,14,'#c6d9dc',500,'center',184);
    }
  });

  Motion.add('xiaolin',{
    id:'mk15',title:'标尺展开成时间网格',group:'结构',duration:5.5,
    description:'沿横轴向上铺开弯曲网格，侧转观察不同时间下的成本刻度。',
    data:{xAxis:'成本',yAxis:'周期',step:20,period:2,unit:'周',columns:11,rows:8,curvature:.46},
    draw(c,t,d){
      for (const n of [d.rows, d.columns]) {
        if (!Number.isInteger(n) || n < 1 || n > 100)
          throw new RangeError('网格行列数应为 1 至 100 之间的整数');
      }
      const a=ease(t,4.4,4.84);
      mesh(c,t,a);
      const maxY=lerp(.068,1,ease(t,-.27,3.52));
      const P=plane(206+25*a,837-84*a,22+13*a,70-80*a,493+161*a,454-78*a);
      const grid=(u,v)=>P(u,1-v);
      const curtain=vertical(c,458-453*maxY,510-451*maxY,'#e7ffff00','#e8ffffac');
      path(c,[[140,22],[140,548],[865-96*a,494-77*a],[865-96*a,5]],'#e4f7ff8a',1.1);
      for(let i=1;i<=d.rows;i++){
        const v=i/(d.rows+1);
        layer(c,ease(maxY,v-.02,v+.045),()=>{
          line(c,grid(0,v),grid(1,v),'#e1ffffab',1.2);
          const [x,y]=grid(0,v);
          label(c,(d.period*i)+' '+d.unit,x-11,y,17+5*a,white,600,'right',62);
        });
      }
      for(let j=1;j<=d.columns;j++){
        const pts=[];
        for(let n=0;n<=52;n++){
          const y=maxY*n/52,x=j/(d.columns+1)*(1+d.curvature*y*y);
          if(x>1) break;
          pts.push(grid(x,y));
        }
        path(c,pts,curtain,1.19);
      }
      for(let j=0;j<=(d.columns+1)*10;j++){
        const u=j/((d.columns+1)*10),[x,y]=grid(u,0);
        const h=j%10===0?7:j%5===0?4:2;
        line(c,[x,y-h],[x,y+1],white,h>5?2.1:1.1);
        if(j>0&&j%10===0&&j/10<=d.columns) {
          box(c,x-17,y-26,34,15,3,'#06131aaa');
          label(c,j/10*d.step,x,y-18,13,white,600,'center',31);
        }
      }
      for(let v=0;v<maxY;v+=1/(8*(d.rows+1))){
        const [x,y]=grid(0,v); line(c,[x-1,y],[x+4,y],white,1.4);
      }
      arrow(c,grid(0,0),grid(0,maxY),white,2.1,13);
      arrow(c,grid(0,0),grid(1,0),white,2.1,13);
      const [x,y]=grid(0,maxY),[X,Y]=grid(1,0);
      label(c,d.yAxis,x-42,y+10,19+3*a,white,700,'center',62,-.1);
      label(c,d.xAxis,X-2,Y-25,18,white,650,'center',56,-.1);
    }
  });

  // Linear interpolation with bounded deterministic detail between editable key samples.
  function samples(values, detail=0, seed=1, subdivisions=10) {
    const out=[];
    for(let i=0;i<values.length-1;i++){
      for(let j=0;j<subdivisions;j++){
        const u=j/subdivisions;
        const drift=(noise(37*seed+i*subdivisions+j)-.5)*detail*Math.sin(u*Math.PI);
        out.push([(i+u)/(values.length-1),lerp(values[i],values[i+1],u)+drift]);
      }
    }
    out.push([1,values[values.length-1]]);return out;
  }

  Motion.add('xiaolin',{
    id:'mk19',title:'横移逐个识别波形',group:'标注',duration:4,
    description:'把蜡烛、通道线与中文注释绑定到同一走势上，镜头沿走势向右移动。',
    data:{values:[23,37,22,43,28,45,67,75,54,42,69,79,43,20,34,49,62,56,41,30,26,29,42,62,63,61,59,60,58,56,80,76,82,72,79,62,52,61,41,50,38,49,32,41,29],marks:['起伏区','双峰','快速回升','弧形整理','斜向通道','高位波动','逐级回落'],detail:10},
    draw(c,t,d){
      c.fillStyle='#030207';c.fillRect(0,0,960,540);
      c.save();c.translate(-86*t,0);c.lineJoin='round';c.lineCap='round';
      c.setLineDash([3,3]);
      for(let y=17;y<540;y+=65)line(c,[0,y],[1380,y],'#631627a8',1.15);
      for(let x=85;x<1380;x+=217)line(c,[x,0],[x,540],'#641421ad',1.1);
      c.setLineDash([]);
      const lo=Math.min(...d.values), span=Math.max(1,Math.max(...d.values)-lo);
      const X=u=>u*1350, Y=n=>462-399*(n-lo)/span;
      const A=i=>[X(i/44),Y(d.values[Math.round((d.values.length-1)*i/44)])];
      let prev=Y(d.values[0]);
      samples(d.values,d.detail,7,4).forEach(([u,n],i)=>{
        const x=X(u),q=Y(n),hi=Math.min(prev,q),low=Math.max(prev,q);
        const color=q>prev?'#58f1ea':'#d92f4c';
        glow(c,color+'6e',3,()=>{
          line(c,[x,hi-noise(i)*20],[x,low+noise(i+3)*21],color,1.6);
          box(c,x-2.5,hi,5,Math.max(3,low-hi),.5,color);
        });
        prev=q+(noise(i+266)-.5)*12;
      });
      const accent='#fbf526';
      for(let pair of [[0,1],[1,2],[2,3],[3,4],[5,7],[7,9],[9,11],[11,12],[12,13],[13,15]]){
        arrow(c,A(pair[0]),A(pair[1]),accent,5.6,15);
      }
      const p=A(17),q=A(23),y=A(20)[1]+30;
      c.beginPath();c.moveTo(...p);c.bezierCurveTo(p[0]+7,y+15,q[0]-8,y+15,...q);
      paint(c,null,accent,5.5);
      for(const offset of [-39,39]){
        const a=A(23),b=A(29);
        arrow(c,[a[0]+5,a[1]+offset],[b[0],b[1]+offset],accent,5,16);
      }
      const x=A(30)[0],r=A(34)[0];
      box(c,x-8,26,r-x+16,138,1.4,null,accent,5.7);
      const marks=[[2,240],[9,52],[14,495],[20,167],[26,120],[32,201],[40,437]];
      marks.forEach(([n,h],i)=>label(c,d.marks[i],A(n)[0],h,25,accent,650,'center',158));
      c.restore();
    }
  });

  function axes(c,P,labels,max,unit){
    for(let i=0;i<=6;i++){
      const v=.83-i*.115;
      line(c,P(.055,v),P(.914,v),'#e5eaf1',.9);
      label(c,Math.round(max*i/6)+unit,...P(.96,v),11,'#647289',500,'center',44);
    }
    labels.forEach((name,i)=>{
      const u=.07+.821*i/Math.max(1,labels.length-1);
      line(c,P(u,.132),P(u,.832),'#f0f2f6',.8);
      label(c,name,...P(u,.89),13,'#415067',500,'center',59);
    });
  }
  function graph(c,P,series,max,color,detail=0,seed=1,w=2){
    const pts=samples(series,detail,seed).map(([u,n])=>P(.055+u*.85,.83-.69*clamp(n/max)));
    c.save();c.lineJoin='round';c.lineCap='round';path(c,pts,color,w);c.restore();
    return pts;
  }
  function badge(c,P,uv,caption,unit){
    const [x,y]=P(...uv);
    tag(c,x-99,Math.max(10,y-36),198,caption,unit,false,68);
  }

  Motion.add('xiaolin',{
    id:'mk20',title:'区间切换与突增定位',group:'折线',duration:6,
    description:'用两段绿带标记预期区间，随后重新定标，用弯箭指向用量突变的起点。',
    data:{title:'试用量突增',sub:'每小时新建项目数',ticks:['上午','中午','下午','傍晚','夜间','次日'],note:'开放邀请',
      normal:[38,39,38,37,38,39,38,40,39,41,40,42,42,43,42,41,42,44,45,44,47,45,46,44,43,43,42,41,43,44,44,43,45,44,44,45],
      surge:[39,37,38,39,41,40,40,38,38,38,40,42,41,43,41,40,40,42,43,44,42,167,132,151,138,137,149,172,162,175,190,195,183,199,202,211],pivot:20},
    draw(c,t,d){
      desk(c,t,true);
      const P=plane(88-t*3.8,925-t*5.3,63,40,477,579);
      panel(c,P);
      const k=ease(t,3.70,4.13);
      const m=Math.max(...d.normal,1), ceiling=Math.ceil(Math.max(...d.surge,1)/30)*30;
      const n=Math.ceil(1.62*m/6)*6;
      function band(a,b,low,high){
        const y=.83-.69*low/n, Y=.83-.69*high/n;
        path(c,[P(a,y+.036),P(a,Y-.036),P(b,Y-.036),P(b,y+.036)],null,0,
          vertical(c,P(a,Y-.04)[1],P(b,y+.04)[1],'#75ee6200','#8dff728d','#9cfe758a','#85ed6300'));
        c.save(); c.setLineDash([7,5]);
        for(let v of [Y,y])line(c,P(a,v),P(b,v),'#52a64f',1.6);
        c.restore();
      }
      layer(c,1-k,()=>{
        axes(c,P,d.ticks,n,'');
        band(.399,.67,m*.68,m*1.18);
        layer(c,ease(t,.74,1.18),()=>band(.67,.912,m*.9,m*1.43));
        graph(c,P,d.normal,n,blue,1.1,3);
      });
      layer(c,k,()=>{
        axes(c,P,d.ticks,ceiling,'');
        graph(c,P,d.surge,ceiling,blue,4.5,2,2.35);
        const j=Math.min(d.surge.length-1,Math.max(0,d.pivot)),x=.055+.85*j/(d.surge.length-1);
        const [X,Y]=P(x,.83-d.surge[j]/ceiling*.69);
        glow(c,blue,14,()=>dot(c,X,Y,6,'#13184e'));
        c.beginPath();c.moveTo(X-114,Y-154);c.quadraticCurveTo(X-40,Y-127,X-9,Y-31);
        c.quadraticCurveTo(X-58,Y-131,X-125,Y-142);c.closePath();paint(c,'#090c12');
        arrow(c,[X-16,Y-48],[X-5,Y-16],ink,3,19);
        label(c,d.note,X-181,Y-166,29,'#0c0e13',700,'center',142,-.09);
      });
      badge(c,P,[.48,.016],d.title,d.sub);
    }
  });

  Motion.add('xiaolin',{
    id:'mk21',title:'柱形与折线双轴叠加',group:'柱形',duration:3.5,
    description:'让月度柱形和周趋势共用横轴，柱顶数字随柱形升起，白色面板外的环境光交替变化。',
    data:{title:'上新后的使用表现',barTitle:'每月新增项目',lineTitle:'每周活跃人数',periods:['三月','四月','五月','六月','七月'],
      bars:[86,157,133,68],weekly:[59,65,61,71,92,110,107,138,148,151,163,152,176,189,181,196,208,197,163,76,49]},
    draw(c,t,d){
      desk(c,t);layer(c,ease(t,.66,1.52)-ease(t,2.36,3.48),()=>desk(c,t*.82,true));
      const H=327,zero=413;
      const lMax=Math.ceil(Math.max(1,...d.bars)/40)*40;
      const rMax=Math.ceil(Math.max(1,...d.weekly)/40)*40;
      layer(c,.25+.75*ease(t,0,.26),()=>{
        box(c,47,58,860,417,12,white);
        tag(c,349,17,262,d.title,'',false,66);
        label(c,d.barTitle,81,89,16,'#116c72',600,'left',171);
        label(c,d.lineTitle,877,89,16,'#294cb1',600,'right',170);
        for(let i=0;i<=4;i++){
          const y=zero-i*.726*H/4;
          c.save();c.setLineDash([3,5]);line(c,[128,y],[812,y],'#c7d1df',1);c.restore();
          label(c,lMax*i/4,110,y,14,'#387e80',600,'right');
          label(c,rMax*i/4,832,y,14,'#516599',600,'left');
        }
        for(let x of [128,812])line(c,[x,152],[x,zero],'#bac9db',1);
        line(c,[128,zero],[812,zero],'#bac9db',1);
        d.periods.forEach((month,i)=>{
          const x=181+145*i;
          label(c,month,x,437,17,ink,650);
          if(i>=d.bars.length)return;
          const progress=.57+.43*ease(t,.07+i*.06,.48+i*.06);
          const h=Math.max(.01,d.bars[i]*237/lMax*progress);
          glow(c,'#0a426a35',7,()=>box(c,x-26,zero-h,52,h,2,vertical(c,zero-h,zero,'#46f4bd','#32bcdf','#3679f1')));
          label(c,d.bars[i],x,zero-h-19,19,ink,650);
        });
        const pts=d.weekly.map((n,i)=>[128+684*i/(d.weekly.length-1),zero-237*n/rMax]);
        c.save();c.lineJoin='round';
        path(c,pts,'#304fd5',3.4);c.restore();
      });
    }
  });

  function rangeBand(c,P,from,to,tint) {
    path(c,[P(from,0),P(to,0),P(to,1),P(from,1)],null,0,tint);
  }
  function channel(c,P,u0,v0,u1,v1,half,progress,color){
    const end=lerp(u0,u1,progress),v=lerp(v0,v1,progress);
    const corners=[P(u0,v0-half),P(end,v-half),P(end,v+half),P(u0,v0+half)];
    c.save();path(c,[P(.02,.02),P(.965,.02),P(.965,.86),P(.02,.86)],null);c.clip();
    glow(c,color,19,()=>path(c,corners,null,0,color));c.restore();
  }
  Motion.add('xiaolin',{
    id:'mk24',title:'多条折线重排刻度',group:'折线',duration:5.25,
    description:'每加入一条曲线就重算纵轴上限，按终点高度排列标签，最后铺上斜向范围色带。',
    data:{title:'每周导出量',sub:'按作品类型统计',names:['长图','海报','动画','短片'],ticks:['第1周','第4周','第7周','第10周','第13周','第16周'],
      values:[[9,15,13,21,26,19,25,28,24,28,33,37,33,42,44,47],[7,12,21,17,29,35,26,21,29,30,27,32,38,32,34,36],[4,16,28,33,38,61,48,43,57,72,49,68,75,98,85,89],[8,14,12,29,37,41,52,51,77,82,87,107,109,115,119,123]],detail:7},
    draw(c,t,d){
      desk(c,t);
      const P=plane(108-t*3.7,903-t*6.7,80,-21,464,562);
      const reveal=[1,ease(t,1.07,1.61),ease(t,2.07,2.6),ease(t,2.88,3.46)];
      const colors=['#3652ce','#ad2a65','#2096a2','#259755'];
      let max=1;
      d.values.forEach((row,i)=>{
        const ceiling=Math.ceil(Math.max(...row,1)/12)*12;
        max=lerp(max,Math.max(max,ceiling),reveal[i]);
      });
      panel(c,P);
      axes(c,P,d.ticks,max,'');
      layer(c,ease(t,4.39,4.98),()=>channel(c,P,.055,.78,.91,.275,.129,1,'#f796a438'));
      const labels=[];
      d.values.forEach((row,i)=>layer(c,reveal[i],()=>{
        const pts=graph(c,(u,v)=>P(u*.864,v),row,max,colors[i],d.detail,12+i,i<2?2.15:1.85);
        const [x,y]=pts[pts.length-1];
        labels.push({i,x,y,top:y});
      }));
      labels.sort((a,b)=>a.y-b.y);
      let baseline=65;
      for(const item of labels){
        const {i,x,y}=item;const Y=Math.max(y,baseline);
        const center=P(.86,.5)[0];
        layer(c,reveal[i],()=>{
          line(c,[x,y],[center-35,Y],colors[i],1.2);
          dot(c,x,y,4.1,colors[i]);
          pill(c,d.names[i],center,Y,70,32,colors[i],colors[i]+'1a');
        });
        baseline=Y+38;
      }
      badge(c,P,[.22,.106],d.title,d.sub);
    }
  });

  Motion.add('xiaolin',{
    id:'fx09',title:'斜色带标出上升通道',group:'折线',duration:5,
    description:'用用户选择的起止样本确定斜率，让带状多边形沿趋势展开。',
    data:{title:'每周新建项目',sub:'开放模板库后',ticks:['第1周','第6周','第11周','第16周','第21周','第26周'],values:[43,31,47,42,36,39,33,28,31,22,32,38,46,49,69,73,62,55,71,78,84,91,74,85,98,109],from:9,to:25,detail:13,bandWidth:.115},
    draw(c,t,d){
      desk(c,t,true);const pan=t/5;
      const P=plane(161-15*pan,933+24*pan,64-19*pan,-56-10*pan,461+18*pan,558+13*pan);
      panel(c,P);
      const max=Math.ceil(Math.max(...d.values,1)/12)*12;
      axes(c,P,d.ticks,max,'');
      const last=d.values.length-1;
      const u=i=>.055+.85*i/last, v=i=>.83-.69*d.values[i]/max;
      const a=Math.round(last*clamp(d.from/last)),b=Math.round(last*clamp(d.to/last));
      const p=ease(t,.92,2.17);
      layer(c,ease(t,.84,1.3),()=>channel(c,P,u(a),v(a),u(b),v(b),d.bandWidth,p,'#ffe94159'));
      graph(c,P,d.values,max,'#455ba3',d.detail,27,2.25);
      badge(c,P,[.50,.089],d.title,d.sub);
    }
  });

  Motion.add('xiaolin',{
    id:'fx10',title:'大区间退成风险窄带',group:'标注',duration:5,
    description:'两块浅黄色背景同步淡出，只留下覆盖异常时段的红色窄带。',
    data:{names:['移动端','桌面端'],ticks:['周一','周二','周三','周四','周五','周六','周日'],detail:10,focus:8,rangeEnd:17,
      values:[[39,54,51,56,66,74,58,61,21,39,54,48,51,63,73,71,78,63,58,57,49,59,55,61,68,64],[38,54,50,56,66,74,52,53,13,24,38,35,34,51,59,54,74,64,61,57,54,58,56,62,66,68]]},
    draw(c,t,d){
      desk(c,t,true);const p=t/5;
      const P=plane(58-27*p,905+30*p,-21-16*p,59-11*p,514+28*p,472-7*p);
      panel(c,P);
      const max=Math.ceil(Math.max(...d.values.flat(),1)/12)*12;
      axes(c,P,d.ticks,max,'');
      const u=i=>.055+.85*clamp(i/(d.values[0].length-1)), middle=u(d.focus);
      const narrow=ease(t,2.57,3.65);
      layer(c,1-narrow,()=>{
        rangeBand(c,P,.016,middle-.048,'#ffe64945');
        rangeBand(c,P,middle+.048,u(d.rangeEnd),'#ffe64945');
      });
      layer(c,narrow,()=>{
        const a=P(middle-.06,.5)[0],b=P(middle+.06,.5)[0];
        rangeBand(c,P,middle-.06,middle+.06,gradient(c,a,0,b,0,'#fa467100','#fa467178','#fa467100'));
      });
      const palette=['#465bb4','#b32c60'];
      d.values.forEach((row,i)=>{
        const color=palette[i];
        graph(c,P,row,max,color,d.detail,i+4,2.25);
        pill(c,d.names[i],...P(.737,i?.199:.702),92,32,color,color+'1b');
      });
    }
  });
})();
