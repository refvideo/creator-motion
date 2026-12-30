(() => {
  'use strict';

  // All positions use a 960 × 540 design surface. No persistent frame state.
  const fonts = "'PingFang SC','Noto Sans CJK SC','Microsoft YaHei',sans-serif";
  const tau = Math.PI * 2;
  const mix = (a, b, u) => a + (b - a) * u;
  const clamp = u => Math.max(0, Math.min(1, u));
  const ease = (t, a, b) => {
    const u = clamp((t - a) / (b - a));
    return u * u * (3 - 2 * u);
  };
  const hash = n => {
    const x = Math.sin(41.6 * n + 14.7) * 48271;
    return x - Math.floor(x);
  };
  const blend = (a, b, u) => {
    const channel = i => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u));
    return '#' + [1, 3, 5].map(i => channel(i).toString(16).padStart(2, '0')).join('');
  };
  function layer(c, alpha, paint) {
    if (alpha <= 0) return;
    c.save();
    c.globalAlpha *= clamp(alpha);
    paint();
    c.restore();
  }
  function gradient(c, x, y, w, h, ...colors) {
    const g = c.createLinearGradient(x, y, x + w, y + h);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }
  function box(c, x, y, w, h, fill, r = 0, border, width = 1) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (border) { c.lineWidth = width; c.strokeStyle = border; c.stroke(); }
  }
  function path(c, points, color, width = 1, filled = false) {
    c.beginPath();
    points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
    if (filled) {
      c.closePath(); c.fillStyle = color; c.fill();
    } else {
      c.lineJoin = 'round'; c.lineCap = 'round';
      c.strokeStyle = color; c.lineWidth = width; c.stroke();
    }
  }
  function dot(c, x, y, r, fill) {
    c.beginPath(); c.arc(x, y, r, 0, tau); c.fillStyle = fill; c.fill();
  }
  function text(c, s, x, y, size, color, width = 930, weight = 600) {
    c.font = weight + ' ' + size + 'px ' + fonts;
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = color;
    c.fillText(String(s), x, y, width);
  }
  function atmosphere(c, colors, shift = 0) {
    c.fillStyle = '#0b0f1e'; c.fillRect(0, 0, 960, 540);
    colors.forEach((color, i) => {
      const x = [72, 800, 322, 910][i] + shift;
      const y = [42, 82, 465, 496][i];
      const g = c.createRadialGradient(x, y, 0, x, y, [460, 370, 390, 380][i]);
      g.addColorStop(0, color); g.addColorStop(1, 'rgba(15,16,24,0)');
      c.fillStyle = g; c.fillRect(0, 0, 960, 540);
    });
  }
  function caption(c, s, x, y, w, h) {
    layer(c, 1, () => {
      c.shadowColor = '#17194855'; c.shadowBlur = 10; c.shadowOffsetY = 4;
      box(c, x - w / 2, y - h / 2, w, h, gradient(c, x - w / 2, y - h / 2, w, h, '#399fa7', '#5b64b9', '#7026ab'), 5, '#384275');
    });
    text(c, s, x, y, h * .48, '#ffffff', w - 24);
  }
  function chip(c, s, x, y, w, h, color) {
    box(c, x - w / 2, y - h / 2, w, h, blend(color, '#ffffff', .87), 4, color, 1.1);
    text(c, s, x, y, h * .58, color, w - 12);
  }
  // Tangent and partial path both use the same quadratic curve.
  function arrow(c, a, b, z, fraction, color, width) {
    if (fraction <= 0) return;
    const pts = [];
    for (let i = 0; i <= 32; i++) {
      const u = fraction * i / 32;
      pts.push(a.map((v, j) => mix(mix(v, b[j], u), mix(b[j], z[j], u), u)));
    }
    path(c, pts, color, width);
    const p = pts[32], q = pts[30];
    const angle = Math.atan2(p[1] - q[1], p[0] - q[0]);
    const v = Math.min(fraction * 70, width * 3.5 + 3);
    const wing = s => [p[0] - v * Math.cos(angle + s), p[1] - v * Math.sin(angle + s)];
    path(c, [wing(-.44), p, wing(.44)], color, Math.max(1.3, width * .7));
  }
  // Project the anchor exactly and the label by its local affine approximation.
  function local(c, project, x, y, paint) {
    const p = project(x, y), u = project(x + 1, y), v = project(x, y + 1);
    layer(c, 1, () => {
      c.transform(u[0] - p[0], u[1] - p[1], v[0] - p[0], v[1] - p[1], p[0], p[1]);
      paint();
    });
  }
  function rect(c, project, x, y, w, h, color) {
    path(c, [project(x, y), project(x + w, y), project(x + w, y + h), project(x, y + h)], color, 0, true);
  }
  function camera(keys, t) {
    let i = 1;
    while (i < keys.length - 1 && keys[i][0] < t) i++;
    const u = ease(t, keys[i - 1][0], keys[i][0]);
    return keys[i].slice(1).map((v, j) => mix(keys[i - 1][j + 1], v, u));
  }

  // Coastlines are invented polygons. Repeated subdivision creates coves rather
  // than a smooth outline. The texture is clipped to the same vector path.
  function coastline(vertices, seed) {
    let points = vertices;
    for (let pass = 0; pass < 4; pass++) {
      const out = [];
      points.forEach(([x, y], j) => {
        const [a, b] = points[(j + 1) % points.length];
        const v = (hash(seed + j + pass * 212) - .5) * .26;
        out.push([x, y], [(x + a) / 2 + (y - b) * v, (y + b) / 2 + (a - x) * v]);
      });
      points = out;
    }
    return points;
  }
  const islands = [
    [[-950,-780],[2100,-780],[1940,-420],[1610,-214],[1260,-244],[1160,-120],[820,-30],[700,-55],[575,29],[473,38],[361,86],[397,120],[492,154],[506,190],[432,241],[383,199],[322,195],[283,222],[290,275],[357,283],[405,323],[438,374],[372,348],[298,320],[250,261],[234,191],[196,141],[112,204],[102,134],[31,110],[-95,127],[-208,225],[-387,277],[-453,391],[-548,286],[-572,187],[-756,111],[-980,278]],
    [[143,339],[221,345],[292,397],[363,418],[480,501],[538,593],[385,537],[268,454],[202,406]],
    [[591,350],[653,312],[713,294],[756,227],[813,259],[792,306],[875,328],[818,366],[841,413],[739,429],[654,411]],
    [[437,108],[466,82],[490,80],[486,101],[460,113]],
    [[730,56],[802,80],[839,164],[908,188],[848,202],[793,135],[752,114]],
    [[1004,264],[1100,352],[1137,495],[1074,442],[1012,372],[963,393]],
    [[-390,366],[-365,391],[-356,437],[-384,457],[-409,411]],
    [[526,609],[631,581],[754,598],[904,642],[921,673],[714,650]],
    [[-784,658],[-383,770],[-292,1000],[-867,1020]],
    [[991,712],[1325,650],[1760,895],[1463,1190],[1071,1050]]
  ].map((shape, i) => coastline(shape, 823 * i));
  function route(c, start, end, bulge, fraction, color) {
    if (fraction <= 0) return;
    const [x, y] = start, [a, b] = end;
    const pts = [];
    for (let i = 0; i <= 100; i++) {
      const u = i / 100 * fraction;
      pts.push([mix(x, a, u) + Math.sin(u * Math.PI) ** .7 * bulge, mix(y, b, u)]);
    }
    layer(c, 1, () => {
      c.setLineDash([8, 10]); c.shadowColor = color; c.shadowBlur = 5;
      path(c, pts, color, 5.1);
    });
  }
  Motion.add('xiaolin', {
    id: 'sg01', title: '从港口分出两条航线', group: '地图', duration: 5.75,
    description: '镜头推向港口，两条虚线错时展开，终点跟随岛岸移动。',
    data: { port: '星沙港', origin: [449, 382], destinations: [[490, 44], [585, 19]], color: '#ff68af' },
    draw(c, t, d) {
      const u = ease(t, .12, 4.87), zoom = .36 + .64 * u;
      const centerX = 596 - 147 * ease(t, 1.3, 4.9);
      layer(c, 1, () => {
        c.fillStyle = gradient(c, 0, 0, 0, 540, '#283860', '#445f87', '#334b73');
        c.fillRect(0, 0, 960, 540);
        c.translate(centerX, 396 - 14 * u);
        c.scale(zoom, zoom * (1.42 - .42 * u));
        c.translate(-449, -382);
        islands.forEach((shape, k) => {
          layer(c, 1, () => {
            const xs = shape.map(p => p[0]), ys = shape.map(p => p[1]);
            const x = Math.min(...xs), y = Math.min(...ys);
            const w = Math.max(...xs) - x, h = Math.max(...ys) - y;
            path(c, shape, gradient(c, x, y, w * .25, h, '#928ba0', '#afa59c', '#d3c7b9'), 0, true);
            c.clip();
            for (let j = 0; j < (k ? 48 : 620); j++) {
              const seed = j * 10 + k * 1900;
              const xx = x + hash(seed) * w, yy = y + hash(seed + 1) * h;
              const r = (12 + hash(seed + 2) * 105) * (k ? .48 : 1);
              const g = c.createRadialGradient(xx, yy, 0, xx, yy, r);
              g.addColorStop(0, j % 3 ? '#51485864' : '#fff7d494'); g.addColorStop(1, '#9b938400');
              c.fillStyle = g; c.fillRect(xx - r, yy - r, 2 * r, 2 * r);
              const ridge = Array.from({ length: 12 }, (_, i) => [xx + i * r / 9, yy + i * r / 14 + r * .13 * hash(seed + i)]);
              path(c, ridge, '#61536445', r * .045);
              path(c, ridge.map(([a,b]) => [a, b - 2]), '#f7efd567', 1.7);
              for (let branch = 1; branch < 11; branch += 2) {
                const [a, b] = ridge[branch];
                const sign = branch % 4 === 1 ? -1 : 1;
                const dx = r * .18 * sign;
                const dy = r * (.1 + .18 * hash(seed + branch)) * -sign;
                path(c, [[a,b],[a+dx*.22,b+dy*.45],[a+dx,b+dy]], '#5c506351', 1.5);
                path(c, [[a+1,b],[a+1+dx*.22,b+dy*.45],[a+1+dx,b+dy]], '#fffcd470', 1);
              }
            }
          });
          path(c, shape.concat([shape[0]]), '#f4e6cf99', 1.2);
        });
        for (let j = 0; j < 18; j++) dot(c, 931 + 21 * Math.sin(j), 206 + j * 7, 1 + hash(j) * 4, '#bcb2a1');
        d.destinations.forEach((end, i) => route(c, d.origin, end, 72 + i * 16, ease(t, 2.42 + i * .7, 4.76 + i * .48), d.color));
        layer(c, ease(t, 2.43, 2.8), () => {
          const [x, y] = d.origin;
          c.shadowBlur = 9; c.shadowColor = d.color;
          dot(c, x, y, 7, d.color); dot(c, x, y, 3.5, '#fff');
          c.shadowColor = '#000314';
          text(c, d.port, x + 15, y + 29, 17, '#ffffff', 114);
        });
      });
      const shade = c.createRadialGradient(480, 230, 148, 480, 230, 555);
      shade.addColorStop(0, '#11193800'); shade.addColorStop(.7, '#11193830'); shade.addColorStop(1, '#091735be');
      c.fillStyle = shade; c.fillRect(0, 0, 960, 540);
    }
  });

  function shares(values) {
    const nonnegative = values.map(v => Math.max(0, Number(v) || 0));
    const sum = nonnegative.reduce((a, b) => a + b, 0);
    return nonnegative.map(v => sum ? v / sum : 1 / nonnegative.length);
  }
  const percent = v => Math.round(v * 100) + '%';
  function paper(c, w, h) {
    layer(c, 1, () => {
      c.shadowColor = '#04061688'; c.shadowBlur = 22; c.shadowOffsetY = 7;
      box(c, 480 - w / 2, 270 - h / 2, w, h, '#ffffff', 12);
    });
  }
  Motion.add('xiaolin', {
    id: 'sg03', title: '扇区之间交接高亮', group: '占比', duration: 6,
    description: '先展示全貌，依次突出两个来源，最后恢复每块扇区的原色。',
    data: { topic: '试用用户来源', labels: ['站内搜索', '好友分享', '活动', '其他'], values: [62, 21, 11, 6], focus: [1, 0] },
    draw(c, t, d) {
      atmosphere(c, ['#39423f', '#494940', '#344145'], -t * 4);
      paper(c, 784, 478);
      const values = shares(d.values), colors = ['#386ac7', '#f36a0e', '#f9b317', '#55b946', '#24868c'];
      const first = ease(t, 1.1, 1.46), next = ease(t, 3.03, 3.5), restore = ease(t, 5.3, 5.86);
      let angle = -Math.PI / 2;
      const tags = [];
      values.forEach((v, i) => {
        if (!v) return;
        const end = angle + tau * v, mid = (angle + end) * .5;
        const tone = colors[i % colors.length];
        const focus = ((i === d.focus[0] ? first * (1 - next) : 0) + (i === d.focus[1] ? next : 0)) * (1 - restore);
        const muted = first * (1 - restore);
        const sector = fill => {
          c.beginPath(); c.moveTo(417, 286); c.arc(417, 286, 169, angle, end);
          c.closePath(); c.fillStyle = fill; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#ffffff'; c.stroke();
        };
        sector(blend(tone, ['#b9babd', '#979699', '#78797b', '#acacb2'][i % 4], muted));
        layer(c, focus, () => sector(gradient(c, 0, 115, 0, 341, '#9424c3', '#601184', '#360643')));
        if (v > .034) text(c, percent(v), 417 + 134 * Math.cos(mid), 286 + 134 * Math.sin(mid), 17, '#ffffff', 48, 700);
        tags.push({ i, tone, muted, focus, x: 417 + 227 * Math.cos(mid), y: 286 + 201 * Math.sin(mid) });
        angle = end;
      });
      tags.forEach((tag, i) => {
        for (const prev of tags.slice(0, i)) {
          if (Math.abs(prev.x - tag.x) < 106 && Math.abs(prev.y - tag.y) < 41) tag.y = prev.y + (tag.y < 260 ? -41 : 41);
        }
        const paint = color => chip(c, d.labels[tag.i], tag.x, Math.max(58, Math.min(482, tag.y)), 96, 34, color);
        paint(blend(tag.tone, '#242031', .37));
        layer(c, tag.muted, () => paint('#a4a4aa'));
        layer(c, tag.focus, () => paint('#681364'));
      });
      caption(c, d.topic, 739, 89, 202, 62);
    }
  });

  Motion.add('xiaolin', {
    id: 'sg13', title: '单柱逐层填色', group: '占比', duration: 5.5,
    description: '灰色底柱锁定总体高度，沿分界线依次显出色块、百分比与图例。',
    data: { topic: '本月订阅构成', period: '第六期', labels: ['基础版', '进阶版', '团队版', '其他'], values: [58, 23, 14, 5] },
    draw(c, t, d) {
      atmosphere(c, ['#594745', '#c19d78', '#695f7a', '#2d3d51'], 5 * t);
      paper(c, 362, 486);
      const ratios = shares(d.values);
      const palette = ['#224e94', '#228974', '#528321', '#373745'];
      const fills = ['#3167e3', '#71e0ca', '#82c843', '#31303c'];
      const times = [.5, 1.65, 2.91, 3.72];
      const baseline = 464, height = 393;
      c.fillStyle = '#e9eaec'; c.fillRect(399, baseline - height, 81, height);
      layer(c, 1 - ease(t, .47, .84), () => {
        const letters = [...String(d.topic)];
        letters.forEach((s, i) => text(c, s, 440, 267 + 24 * (i - (letters.length - 1) / 2), 18, '#8d9399'));
      });
      let bottom = baseline, previous = baseline + 36;
      ratios.forEach((value, i) => {
        const h = value * height, y = bottom - h, center = bottom - h / 2;
        const color = palette[i % palette.length];
        const start = times[i] ?? 4.3;
        const ly = Math.min(previous - 36, Math.max(64, center));
        layer(c, ease(t, start, start + .38), () => {
          const fill = i ? fills[i % 4] : gradient(c, 0, y, 0, h, '#396ce4', '#10375e');
          c.fillStyle = fill; c.fillRect(399, y, 81, Math.max(0, h - 1));
          text(c, percent(value), 440, h < 17 ? y - 11 : center, Math.min(21, 12 + h / 10), h < 17 || i === 1 ? '#26394d' : '#ffffff', 63, 700);
          if (Math.abs(center - ly) > 3) path(c, [[483, center], [502, ly]], color);
          chip(c, d.labels[i], 568, ly, 113, 31, color);
        });
        previous = ly; bottom = y;
      });
      [baseline, baseline - height].forEach(y => path(c, [[347, y], [622, y]], '#474b51'));
      text(c, d.period, 440, 485, 15, '#52555a', 132);
    }
  });

  function skyline(c, x, y, w, h, seed) {
    for (let i = 0; i < 27; i++) {
      const width = w / 27, height = (.14 + hash(i + seed) * .86) * h;
      const left = x + i * width;
      c.fillStyle = gradient(c, left, y - height, 0, height, '#174576', '#101830');
      c.fillRect(left, y - height, width, height);
      c.fillStyle = '#91d8fa88'; c.fillRect(left, y - height, 1, height);
      for (let j = 5; j < height; j += 6) {
        c.fillStyle = hash(i * 7 + j) > .42 ? '#84d6ec' : '#fcba67';
        c.fillRect(left + 3, y - j, Math.max(1, width * .22), 1);
      }
    }
  }
  Motion.add('xiaolin', {
    id: 'sg06', title: '横移点亮策略卡', group: '结构', duration: 4,
    description: '连接带从左向右交接亮色，第二张卡片在镜头平移时揭晓。',
    data: { topic: '新品上线', stages: ['体验招募', '功能试用', '渠道投放', '用户回访'] },
    draw(c, t, d) {
      atmosphere(c, ['#191122', '#254461', '#3a192b', '#12172e'], -15 * t);
      layer(c, .24, () => skyline(c, -20 - 4 * t, 540, 1050, 256, 51));
      for (let y = 5; y < 540; y += 14) {
        for (let x = 4; x < 960; x += 14) {
          c.fillStyle = '#b7d9fb20'; c.fillRect(x, y, 1.2, 1.2);
        }
      }
      const dim = ease(t, .88, 1.37), reveal = ease(t, 1.01, 1.57);
      const xShift = 31 - 12.5 * t;
      const spacing = 310, left = 405 - spacing + xShift;
      const count = d.stages.length;
      const parent = 526 + xShift * .68;
      d.stages.forEach((label, i) => {
        const active = i === 0 ? 1 - dim : i === 1 ? reveal : 0;
        const base = left + i * spacing;
        const root = parent + (i - (count - 1) / 2) * 111;
        const ribbon = gradient(c, 0, 150, 0, 95, blend('#3c4555', '#33437c', active), blend('#535462', '#8b8b92', active), blend('#252530', '#f3dd85', active));
        c.beginPath(); c.moveTo(root - 55, 151);
        c.bezierCurveTo(root - 55, 187, base - 119, 183, base - 119, 241);
        c.lineTo(base + 119, 241);
        c.bezierCurveTo(base + 119, 190, root + 55, 187, root + 55, 151);
        c.closePath(); c.fillStyle = ribbon; c.fill();
        const card = (x, y) => [base + x * (1 + y * .00065) + (i - 1) * y * .085, 235 + y];
        layer(c, 1, () => {
          const front = gradient(c, 0, 235, 0, 159, blend('#131425', '#ffefaa', active), blend('#221224', '#d9b543', active));
          const edge = blend('#646174', '#fff1ba', active);
          c.shadowBlur = 12 + 8 * active; c.shadowColor = active > .3 ? '#fce57666' : '#03010a';
          const corners = [card(-119, 0), card(119, 0), card(119, 156), card(-119, 156)];
          path(c, corners, front, 0, true);
          c.shadowBlur = 0; c.clip();
          for (let k = 0; k < 3; k++) {
            c.beginPath(); c.arc(base, 316, 72 + k * 10, -1.4 + k, 3.4 + k);
            c.strokeStyle = '#fffadf42'; c.lineWidth = k ? .9 : 2; c.stroke();
          }
          const shown = i === 0 ? 1 : i === 1 ? reveal : 0;
          layer(c, 1 - shown, () => text(c, '?', base, 311, 78, '#8d8997', 119, 800));
          layer(c, shown, () => {
            skyline(c, base - 141, 394, 282, 46, i * 19);
            text(c, label, base, 301, 32, blend('#ffffff', '#373e74', active), 202, 700);
          });
          path(c, corners.concat([corners[0]]), edge, 3);
        });
      });
      layer(c, 1, () => {
        c.shadowBlur = 17; c.shadowColor = '#ffd68863';
        box(c, parent - 222, 27, 444, 128, gradient(c, parent - 222, 27, 444, 75, '#111329', '#16426a', '#662417'), 10, '#e9d79a', 1.6);
        c.shadowBlur = 0; c.clip();
        skyline(c, parent - 220, 157, 440, 56, 15);
        text(c, d.topic, parent, 83, 42, '#f9efdc', 362, 700);
      });
    }
  });

  Motion.add('xiaolin', {
    id: 'sg10', title: '锁定末列分段圈注', group: '柱形', duration: 6,
    description: '旋转整张堆叠柱图，其他列退灰，再推近末列依次圈出两种来源。',
    data: {
      topic: '各期新用户来源', labels: ['活动页', '邀请', '搜索', '社区', '其他'],
      // One row per period, bottom segment first.
      periods: [[5,71,3,16,5],[5,67,6,18,4],[7,63,8,17,5],[8,56,10,18,8],
        [9,53,12,20,6],[9,50,14,22,5],[11,51,13,18,7],[12,46,15,22,5],
        [10,44,19,20,7],[12,39,24,20,5],[13,38,25,19,5],[14,33,29,18,6],
        [15,29,26,23,7],[14,25,30,24,7],[17,22,28,20,13],[14,16,31,19,20]]
    },
    draw(c, t, d) {
      atmosphere(c, ['#695758', '#ad8655', '#51465a']);
      const [x0, y0, sx, sy, taper, pitch] = camera([
        [0, 810, 445, .44, .47, -.000016, -.003],
        [.68, 701, 467, .52, .542, .00015, .035],
        [1.51, 696, 471, .53, .55, .000155, .033],
        [2.23, 575, 450, .87, .896, .00019, .064],
        [3.35, 574, 450, .88, .897, .00019, .064],
        [4.05, 574, 493, .88, .897, .00019, .064],
        [6, 573, 493, .88, .9, .00019, .064]
      ], t);
      const p = (x, y) => [x0 + x * sx / (1 - taper * x), y0 + (y * sy + x * pitch) / (1 - taper * x)];
      rect(c, p, -1530, -892, 1830, 1040, '#ffffff');
      const change = ease(t, .25, .73);
      const colors = ['#5088c9', '#192e50', '#8db446', '#76c4cc', '#365680'];
      const inks = ['#285c93', '#192e50', '#55751d', '#256b77', '#344564'];
      for (let n = 0; n <= 10; n++) {
        path(c, [p(-1410, -78 * n), p(45, -78 * n)], '#e8edf0', .65);
        local(c, p, -1460, -78 * n, () => text(c, n * 10 + '%', 0, 0, 21, '#697484'));
      }
      const count = d.periods.length, stride = 1380 / count;
      d.periods.forEach((row, j) => {
        const x = (j + 1 - count) * stride;
        let bottom = 0;
        const last = j === count - 1;
        shares(row).forEach((value, k) => {
          const h = value * 780, center = bottom - h / 2;
          const color = colors[k % colors.length], ink = inks[k % inks.length];
          const dim = k === 1 ? '#581486' : ['#c3c3c7', '#b6b6b9', '#aeaeb3', '#d4d4d7', '#76767b'][k % 5];
          const width = Math.min(52, stride * .53);
          rect(c, p, x - width / 2, bottom - h, width, Math.max(.001, h - .6), blend(dim, last ? color : '#ffffff', change));
          if (!last) layer(c, change * .16, () => rect(c, p, x - width / 2, bottom - h, width, h, color));
          if (last) {
            if (p(140, center)[1] >= 34) local(c, p, 140, center, () => chip(c, d.labels[k], 0, 0, 142, Math.min(75, h * .83), blend(k === 1 ? '#451573' : '#92949b', ink, change)));
            if (k === 1 || k === 2) {
              const a = k === 1 ? ease(t, 2.1, 2.49) : ease(t, 4, 4.4);
              layer(c, a, () => local(c, p, -103, center, () => text(c, percent(value), 0, 0, 43, ink, 122, 700)));
              layer(c, a * (k === 1 ? 1 - ease(t, 3.9, 4.19) : 1), () => {
                c.setLineDash([2, 3]);
                const y = bottom - h - 8;
                path(c, [p(-182, y), p(248, y), p(248, bottom + 8), p(-182, bottom + 8), p(-182, y)], '#667384', 1);
              });
            }
          }
          bottom -= h;
        });
        local(c, p, x, 34, () => {
          c.rotate(-.66);
          text(c, '第' + (j + 1) + '期', 0, 0, 24, last ? '#586074' : blend('#50556a', '#ccd2d8', change), stride);
        });
      });
      caption(c, d.topic, 150, 53, 243, 56);
    }
  });

  Motion.add('xiaolin', {
    id: 'fx08', title: '弧形箭头接力', group: '关系', duration: 5.95,
    description: '每根箭头沿切线生长，第四张卡回到上方，前两步退暗。',
    data: { steps: ['用户试用', '上手时间', '完成率', '用户推荐'], trends: [1, -1, 1, 1], tags: ['体验入口', '关键转化'] },
    draw(c, t, d) {
      atmosphere(c, ['#19141c', '#091821', '#10171c']);
      layer(c, .23, () => {
        for (let j = 0; j < 9; j++) {
          const y = j * 85 - 42 + 12 * Math.cos(t / 2);
          const pts = Array.from({ length: 78 }, (_, k) => [k * 17 - 29 * t, y + 20 * Math.sin(k / 4) + hash(j * 70 + k) * 18]);
          path(c, pts, '#366365', 1.2);
          for (let i = 0; i < 8; i++) {
            const x = 60 + i * 187 - 33 * t;
            text(c, Math.round(hash(7 * j + i) * 999) / 10 + '%', x, y, 26, '#598078', 93, 500);
            dot(c, x + 55, y, 2.2, '#80afb1');
          }
        }
      });
      const dim = 1 - .62 * ease(t, 5.16, 5.67);
      [[186,209,-1],[480,286,.37],[774,209,2.65],[480,140,4.41]].forEach(([x, y, start], i) => {
        const dark = i % 2 === 0;
        layer(c, ease(t, start, start + .4) * (i < 2 ? dim : 1), () => {
          c.shadowColor = '#eee9946e'; c.shadowBlur = 21;
          const fill = dark ? '#030509f5' : gradient(c, x - 104, y, 208, 0, '#fffce8', '#e8e394');
          box(c, x - 104, y - 46, 208, 92, fill, 8, '#ece6ac', 1);
          c.shadowBlur = 0;
          layer(c, .65, () => {
            c.setLineDash([1, 2]);
            box(c, x - 99, y - 41, 198, 82, null, 5, dark ? '#98998b' : '#9b916f');
          });
          const ink = dark ? '#fff8bf' : '#7c502e';
          text(c, d.steps[i], x, y - 1, 25, ink, 128, 700);
          for (const dx of [-79, 79]) {
            const a = x + dx, sign = Math.sign(d.trends[i]) || 1;
            path(c, [[a, y + 10 * sign], [a, y - 6 * sign]], ink, 6);
            path(c, [[a, y - 15 * sign], [a - 9, y - sign], [a + 9, y - sign]], ink, 0, true);
          }
          if (dark) {
            box(c, x - 42, y + 33, 84, 24, '#ece394', 4);
            text(c, d.tags[i / 2], x, y + 45, 14, '#6a4b29', 76);
          }
        });
      });
      [
        [[302,258],[308,280],[363,284],.4],
        [[597,293],[631,301],[662,258],2.58],
        [[660,162],[653,139],[596,135],4.46]
      ].forEach(([a,b,z,start], i) => layer(c, i ? 1 : dim, () => arrow(c, a, b, z, ease(t, start, start + .35), '#ffffff', 4.8)));
    }
  });

  // The same camera is shared by the line and column layers. Anchors are
  // sampled in graph units, before the perspective divide.
  function board(c, t, colors, left, height, slope, tilt = 0) {
    atmosphere(c, colors, 6 * t);
    const p = (x, y) => {
      const u = x / 800;
      const z = u / (1 + slope * (1 - u));
      return [mix(left, 958, z), 259 + tilt * (z - .5) + (y - 240) * height / (1 + slope * (1 - u))];
    };
    layer(c, 1, () => {
      c.shadowBlur = 23; c.shadowColor = '#000000aa';
      rect(c, p, 0, 0, 800, 480, '#ffffff');
    });
    return p;
  }
  function grid(c, p, low, high, zero = false) {
    for (let j = 0; j <= 5; j++) {
      const y = 422 - 72 * j;
      path(c, [p(24, y), p(744, y)], '#e5e9ee', .9);
      local(c, p, 771, y, () => text(c, Math.round(mix(low, high, j / 5) * 10) / 10, 0, 0, 12, '#68707f', 46, 500));
    }
    for (let j = 0; j <= 6; j++) {
      local(c, p, 31 + j * 118, 446, () => text(c, '第' + (j * 4 + 1) + '周', 0, 0, 13, '#606976', 73, 500));
    }
    if (zero) {
      const y = 422 + 360 * low / (high - low);
      path(c, [p(24, y), p(744, y)], '#8a979f', 1);
    }
  }
  function sample(data, u) {
    const i = clamp(u) * (data.length - 1);
    return mix(data[Math.floor(i)], data[Math.ceil(i)], i % 1);
  }
  function series(p, data, max, n = 240, roughness = .016, key = 4) {
    const span = Math.max(...data) - Math.min(...data);
    return Array.from({ length: n + 1 }, (_, i) => {
      const u = i / n;
      const detail = (hash(key * 314 + i) - .5 + .38 * Math.sin(i * .91)) * span * roughness;
      const y = 422 - 360 * clamp((sample(data, u) + (i && i < n ? detail : 0)) / max);
      return p(24 + 720 * u, y);
    });
  }
  function line(c, p, data, high, color, key = 4) {
    const points = series(p, data, high, 300, .035, key);
    path(c, points, color, 1.65);
    dot(c, ...points[points.length - 1], 2.9, color);
    return points;
  }
  function bars(c, p, data, low, high, n = data.length) {
    const unit = 720 / n;
    const zero = 422 + 360 * low / (high - low);
    for (let i = 0; i < n; i++) {
      const value = sample(data, i / Math.max(1, n - 1));
      const y = 422 - 360 * (value - low) / (high - low);
      rect(c, p, 24 + (i + .08) * unit, y, unit * .84, zero - y, value > 0 ? '#48799f' : '#e9c97e');
    }
  }
  const seriesBlue = '#5367a7', seriesRose = '#b54f72';

  Motion.add('xiaolin', {
    id: 'fx14', title: '趋势带交给两个事件点', group: '折线', duration: 5.9,
    description: '镜头退到长图，淡红趋势带沿曲线铺开。色带隐去后，两条细引线接到同一条注解。',
    data: {
      metric: '响应耗时持续缩短', start: '接口改造', note: '两轮性能优化',
      values: [64,70,65,71,80,67,72,53,92,74,62,65,57,43,47,33,25,29,28,25,23,46,38,42,46]
    },
    draw(c, t, d) {
      const zoom = ease(t, .25, 1.18);
      const p = board(c, t, ['#223434', '#423969', '#39234a'], 201 - 63 * zoom - 3 * t, 1.1 + .12 * zoom, .08 + .24 * zoom, -12);
      const q = (x, y) => p(16 + (x - 16) * mix(1.68, 1, zoom), y);
      const high = Math.max(...d.values) * 1.09;
      layer(c, 1, () => {
        rect(c, p, 0, 0, 800, 480, '#ffffff'); c.clip();
        grid(c, q, 0, high);
        rect(c, q, 217, 20, 27, 404, '#dff0fa');
        const a = line(c, q, d.values, high, seriesBlue);
        const start = a[88];
        arrow(c, q(126, 91), q(170, 65), [start[0] - 10, start[1] - 21], 1, '#37375d', 2.9);
        local(c, q, 84, 82, () => text(c, d.start, 0, 0, 21, '#333650', 120));
        const fade = 1 - ease(t, 4.32, 4.79);
        const u = ease(t, 1.62, 2.25);
        if (u > 0) layer(c, fade, () => {
          const pts = Array.from({length: 61}, (_, i) => {
            const z = i / 60 * u;
            const a = (1 - z) ** 2;
            return q(238 + 461 * z, 131 + 169 * (1 - a));
          });
          for (let j = 0; j < 10; j++) path(c, pts, '#ec397310', 114 - j * 6);
          layer(c, ease(t, 1.88, 2.32), () => local(c, q, 498, 144, () => text(c, d.metric, 0, 0, 23, '#98234f', 268, 700)));
        });
        layer(c, ease(t, 4.34, 4.8), () => {
          const label = q(531, 365);
          for (const j of [187, 250]) {
            path(c, [a[j], label], '#33375c', 1.2);
            dot(c, ...a[j], 5.4, '#363759');
          }
          local(c, q, 531, 385, () => text(c, d.note, 0, 0, 20, '#242640', 240));
        });
      });
    }
  });

  Motion.add('xiaolin', {
    id: 'fx19', title: '叠入反向曲线', group: '折线', duration: 5.4,
    description: '下降线先占住画面，上升线与同色标签随后叠入，两条曲线共用横轴和量程。',
    data: {
      labels: ['手动处理', '自动处理'],
      first: [72,69,63,54,48,43,45,38,31,28,19,20,16,15,13,14,12],
      second: [8,9,15,23,34,41,56,61,65,63,68,76,77,83,87,85,91]
    },
    draw(c, t, d) {
      const p = board(c, t, ['#571861', '#17523f', '#4d2531'], 219 - 6 * t, 1.17, .29, -5);
      const high = Math.ceil(Math.max(...d.first, ...d.second, 1) / 10) * 10;
      grid(c, p, 0, high);
      line(c, p, d.first, high, seriesBlue);
      local(c, p, 548, 249, () => chip(c, d.labels[0], 0, 0, 124, 33, seriesBlue));
      layer(c, ease(t, 2.06, 2.81), () => {
        line(c, p, d.second, high, seriesRose, 13);
        local(c, p, 461, 91, () => chip(c, d.labels[1], 0, 0, 124, 33, seriesRose));
      });
    }
  });

  Motion.add('xiaolin', {
    id: 'fx23', title: '同一块图板从线切到柱', group: '柱形', duration: 5.3,
    description: '保留图板的透视位置和转动速度，把趋势线、量程和标题一起换成柱图。',
    data: {
      labels: ['每日访问', '新增试用'],
      visits: [14,15,15,19,21,20,22,23,21,24,26,28,27,32,91,76,81,84,89,86,94],
      trials: [7,9,17,16,13,10,9,9,13,19,25,23,21,28,31,33,39,41,38]
    },
    draw(c, t, d) {
      const u = ease(t, 1.82, 2.42);
      const p = board(c, t, ['#66202c', '#254736', '#124e3a'], 189 + t * 2, 1.12 - u * .064, .24 + .022 * t, -27);
      const show = (name, index) => local(c, p, 402, 88, () => caption(c, name, 0, 0, index ? 218 : 185, 58));
      const high = values => Math.max(5, 5 * Math.ceil(Math.max(...values) / 5));
      layer(c, 1 - u, () => {
        grid(c, p, 0, high(d.visits));
        line(c, p, d.visits, high(d.visits), seriesBlue);
        show(d.labels[0], 0);
      });
      layer(c, u, () => {
        grid(c, p, 0, high(d.trials));
        bars(c, p, d.trials, 0, high(d.trials), 96);
        show(d.labels[1], 1);
      });
    }
  });

  Motion.add('xiaolin', {
    id: 'fx26', title: '跨图保留同一段时间窗', group: '柱形', duration: 5.3,
    description: '浅青底色固定在同一日期范围，密柱换成宽柱，负值落到新零线下方。',
    data: {
      labels: ['试用请求', '席位净增长'], window: [.13, .72],
      activity: [21,15,14,28,24,28,19,22,18,12,13,8,16,24,25,16,14,8,16,39,55,78,62,42,30,28,18,16],
      seats: [-6,-3,-2,-1,6,10,13,16,19,22,21,15,12,17,-5]
    },
    draw(c, t, d) {
      const p = board(c, t, ['#181b38', '#6b1832', '#254229'], 219 + 5 * t, 1.08, .34, 24);
      const u = ease(t, 2.13, 2.71);
      rect(c, p, 24 + d.window[0] * 720, 8, (d.window[1] - d.window[0]) * 720, 463, '#d1fff8');
      const high = Math.max(5, Math.ceil(Math.max(...d.activity) / 5) * 5);
      layer(c, 1 - u, () => {
        grid(c, p, 0, high);
        bars(c, p, d.activity, 0, high, 162);
        local(c, p, 362, 75, () => caption(c, d.labels[0], 0, 0, 200, 57));
      });
      layer(c, u, () => {
        const top = Math.max(1, ...d.seats) * 1.27;
        const bottom = Math.min(-1, ...d.seats, -.35 * top) * 1.21;
        grid(c, p, bottom, top, true);
        bars(c, p, d.seats, bottom, top);
        local(c, p, 362, 75, () => caption(c, d.labels[1], 0, 0, 227, 57));
      });
    }
  });

  Motion.add('xiaolin', {
    id: 'fx30', title: '极值压低旧线', group: '折线', duration: 5.32,
    description: '第三条折线加入时扩大纵轴量程，前两组数据保持原值，视觉上同时向底部收缩。',
    data: {
      labels: ['网页端', '移动端', '批量导入'],
      web: [6,7,9,18,16,28,45,57,54,68,71,67,76,84,86,95],
      mobile: [13,21,32,25,29,40,51,46,49,52,42,36,31,38,35,32],
      bulk: [9,16,20,33,42,50,71,83,177,181,200,206,211,236,990,1040,1090]
    },
    draw(c, t, d) {
      const p = board(c, t, ['#78432c', '#622324', '#6d1e1c'], 186 - 6 * t, 1.14, .33, -12);
      const u = ease(t, 3.14, 3.65);
      const top = Math.max(1, ...d.web, ...d.mobile);
      const high = mix(top, Math.max(top, ...d.bulk), u) * 1.04;
      grid(c, p, 0, high);
      line(c, p, d.web, high, seriesBlue, 16);

      layer(c, ease(t, .58, 1.05), () => {
        line(c, p, d.mobile, high, seriesRose, 29);
        local(c, p, 496, mix(319, 430, u), () => chip(c, d.labels[1], 0, 0, 120, 32, seriesRose));
      });
      layer(c, u, () => {
        path(c, series(p, d.bulk, high, 250, .006, 41), '#9d5a43', 1.85);
        local(c, p, 515, 95, () => chip(c, d.labels[2], 0, 0, 150, 31, '#9d5a43'));
      });
      local(c, p, 598, mix(96, 365, u), () => chip(c, d.labels[0], 0, 0, 120, 32, seriesBlue));
    }
  });

  Motion.add('xiaolin', {
    id: 'fx35', title: '从事件特写拉回全程', group: '时间', duration: 5.1,
    description: '折线、标签与引线固定在同一平面，镜头掠过关键事件，再拉远看完整周期。',
    data: {
      topic: '每日活跃用户', categories: ['体验', '渠道', '运营', '版本'],
      values: [22,27,43,33,52,36,24,32,38,27,25,43,49,43,55,67,52,80,89,75,87,68,64,39,36,28,45,34,37,21,19,27,36,31,39,53,69,60,71,56,67],
      // Each event attaches to a sample. Label heights are in chart units.
      events: [
        {at:4, label:'首次内测', kind:0, y:141},
        {at:8, label:'邀请奖励', kind:2, y:239},
        {at:12, label:'模板上架', kind:3, y:123},
        {at:18, label:'开放注册', kind:1, y:69},
        {at:23, label:'试用期结束', kind:2, y:129},
        {at:27, label:'入口调整', kind:0, y:216},
        {at:30, label:'版本迁移', kind:3, y:282},
        {at:36, label:'团队版上线', kind:1, y:111}
      ]
    },
    draw(c, t, d) {
      const [x, y, sx, sy, k, tilt, shear] = camera([
        [0, 164, 220, 1.36, 1.44, -.00042, -.03, 0],
        [.55, 274, 217, 1.26, 1.38, -.00047, -.07, 0],
        [.88, 703, 93, 1.47, 1.64, .00038, .12, 0],
        [1.11, 717, 120, 1.48, 1.6, .00034, .12, 0],
        [1.34, 707, 296, 1.29, 1.41, .00028, -.1, 0],
        [1.62, 694, 294, 1.24, 1.39, .00027, -.1, 0],
        [1.91, 270, 235, 1.8, 1.94, -.00023, -.06, 0],
        [2.07, 298, 237, 1.82, 1.93, -.0002, -.05, 0],
        [2.26, 610, 150, 1.89, .79, 0, 0, .22],
        [2.44, 489, 245, 1.71, 1.48, 0, 0, -.17],
        [2.78, 427, 204, 1, 1, 0, 0, 0],
        [5.1, 392, 204, 1, 1, 0, 0, 0]
      ], t);
      const p = (a, b) => {
        const dx = a - 424, dy = b - 204;
        const w = Math.max(.25, 1 + k * dx);
        return [x + (dx * sx + shear * dy) / w, y + (dy * sy + tilt * dx) / w];
      };
      const top = Math.max(1, ...d.values), n = d.values.length - 1;
      const place = value => 488 - 300 * value / top;
      const colors = ['#ae92f1','#96d968','#d4d8de','#e86271'];
      c.fillStyle = gradient(c, 0, 0, 0, 540, '#1b1c28', '#111421');
      c.fillRect(0, 0, 960, 540);
      for (let i = -10; i < 35; i++) path(c, [p(-200, i * 24), p(1280, i * 24)], '#ffffff09', .9);
      for (let i = -4; i < 19; i++) path(c, [p(i * 72, -200), p(i * 72, 800)], '#ffffff09', .9);
      for (let i = 0; i <= n; i += 4) local(c, p, 12 + 920 * i / n, 493, () => text(c, '第' + (i + 1) + '天', 0, 0, 11, '#979db4', 67, 500));
      const trace = Array.from({ length: 641 }, (_, i) => {
        const u = i / 640;
        const jitter = (hash(i * 13) - .5) * 19 + 4 * Math.sin(i * .63);
        return p(12 + u * 920, place(sample(d.values, u)) + jitter);
      });
      path(c, [p(12, 489), ...trace, p(932, 489)], gradient(c, 0, 80, 0, 403, '#273e974f', '#242b5419'), 0, true);
      layer(c, 1, () => {
        c.shadowBlur = 4; c.shadowColor = '#3864e999';
        path(c, trace, '#4862cf', 1.85 * Math.sqrt(sx));
      });
      d.events.forEach(({at, label, kind, y: labelY}, j) => {
        const index = Math.min(n, Math.max(0, Math.round(at)));
        const ax = 12 + 920 * index / n, ay = place(d.values[index]);
        const bx = ax + (j % 2 ? -24 : 22);
        const color = colors[kind % 4];
        arrow(c, p(bx, labelY + 24), p(bx, (labelY + ay) / 2), p(ax, ay - 16), 1, '#b5d3df', 2.1 * Math.sqrt(sx));
        local(c, p, bx, labelY, () => {
          dot(c, 0, -24, 6.5, gradient(c, -3, -31, 6, 14, '#f7eeee', color));
          text(c, label, 0, 0, 18, '#f5f6ff', 115);
        });
      });
      layer(c, 1, () => {
        c.shadowColor = '#d6ba8055'; c.shadowBlur = 13;
        box(c, 730, 20, 215, 47, '#090c13ee', 6, '#c9bd9c');
        box(c, 531, 494, 415, 35, '#080c15ee', 5, '#8b867c');
      });
      text(c, d.topic, 837, 44, 22, '#e2c7ad', 192);
      d.categories.forEach((label, i) => {
        dot(c, 553 + 102 * i, 511, 5.6, colors[i % 4]);
        text(c, label, 596 + 102 * i, 511, 15, '#e1dcec', 65, 500);
      });
    }
  });
})();
