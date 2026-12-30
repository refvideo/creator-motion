<a id="top"></a>
<a href="https://refvideo.com/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=creator_motion&amp;utm_content=cover"><img width="100%" src="assets/readme/cover.svg" alt="Creator Motion · RefVideo 创作者动效库"></a>

<p align="center">
  <strong>换上自己的数据，做一段图表动画。</strong><br>
  离线预览　 ·　 自定义文案　 ·　 导出 MP4　 ·　 <a href="LICENSE">MIT 开源</a>
</p>

<p align="center">
  <a href="https://refvideo.com/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=creator_motion&amp;utm_content=button"><img height="42" alt="去 RefVideo 找参考" src="assets/readme/refvideo.svg"></a>
  &nbsp;
  <a href="https://github.com/refvideo/creator-motion/archive/refs/heads/main.zip"><img height="42" alt="下载全部模板" src="assets/readme/download.svg"></a>
</p>

<p align="center">
  <a href="#gallery">动效图库</a>　 ·　 <a href="#start">快速上手</a>　 ·　 <a href="#export">导出 MP4</a>　 ·　 <a href="https://github.com/refvideo/creator-motion/issues/new">推荐博主</a>　 ·　 <a href="docs/english.md">English</a>
</p>

<a id="gallery"></a>
<!-- gallery:start -->

<a id="creator-xiaolin"></a>

## 小Lin说 · 36 个动效模板

点击动图或编号查看源码。[104 段分镜笔记](creators/xiaolin/NOTES.md)记录了原片出处、时间点和实现思路。

<p><a href="#xiaolin-picks">精选</a> &nbsp;·&nbsp; <a href="#xiaolin-share">量级与占比</a> &nbsp;·&nbsp; <a href="#xiaolin-numbers">数字与文字</a> &nbsp;·&nbsp; <a href="#xiaolin-trends">趋势与拐点</a> &nbsp;·&nbsp; <a href="#xiaolin-compare">多图对照</a> &nbsp;·&nbsp; <a href="#xiaolin-perspective">曲线与透视</a> &nbsp;·&nbsp; <a href="#xiaolin-story">路径与时空</a></p>

<a id="xiaolin-picks"></a>

### 精选　`12`

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L148"><img width="100%" src="assets/xiaolin/db02.gif" alt="双线差额填充"></a><br>
      <strong>双线差额填充</strong>　<a href="creators/xiaolin/explain.js#L148"><code>db02</code></a><br>
      <sub>先撤下说明卡，再按每个时点两条线的高差绘制竖条，交叉后换色。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L376"><img width="100%" src="assets/xiaolin/sg10.gif" alt="锁定末列分段圈注"></a><br>
      <strong>锁定末列分段圈注</strong>　<a href="creators/xiaolin/patterns.js#L376"><code>sg10</code></a><br>
      <sub>旋转整张堆叠柱图，其他列退灰，再推近末列依次圈出两种来源。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L237"><img width="100%" src="assets/xiaolin/mk12.gif" alt="同一饼图三次换焦点"></a><br>
      <strong>同一饼图三次换焦点</strong>　<a href="creators/xiaolin/markets.js#L237"><code>mk12</code></a><br>
      <sub>依次突出单项、两项合计和最大项，标签和扇区同步变色。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L605"><img width="100%" src="assets/xiaolin/fx10.gif" alt="大区间退成风险窄带"></a><br>
      <strong>大区间退成风险窄带</strong>　<a href="creators/xiaolin/markets.js#L605"><code>fx10</code></a><br>
      <sub>两块浅黄色背景同步淡出，只留下覆盖异常时段的红色窄带。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L642"><img width="100%" src="assets/xiaolin/fx26.gif" alt="跨图保留同一段时间窗"></a><br>
      <strong>跨图保留同一段时间窗</strong>　<a href="creators/xiaolin/patterns.js#L642"><code>fx26</code></a><br>
      <sub>浅青底色固定在同一日期范围，密柱换成宽柱，负值落到新零线下方。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L670"><img width="100%" src="assets/xiaolin/fx30.gif" alt="极值压低旧线"></a><br>
      <strong>极值压低旧线</strong>　<a href="creators/xiaolin/patterns.js#L670"><code>fx30</code></a><br>
      <sub>第三条折线加入时扩大纵轴量程，前两组数据保持原值，视觉上同时向底部收缩。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L390"><img width="100%" src="assets/xiaolin/mk19.gif" alt="横移逐个识别波形"></a><br>
      <strong>横移逐个识别波形</strong>　<a href="creators/xiaolin/markets.js#L390"><code>mk19</code></a><br>
      <sub>把蜡烛、通道线与中文注释绑定到同一走势上，镜头沿走势向右移动。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L164"><img width="100%" src="assets/xiaolin/mk05.gif" alt="榜单推近与换行聚焦"></a><br>
      <strong>榜单推近与换行聚焦</strong>　<a href="creators/xiaolin/markets.js#L164"><code>mk05</code></a><br>
      <sub>按榜首定位放大整张表，再让黄色高亮条沿行距移动。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L255"><img width="100%" src="assets/xiaolin/db12.gif" alt="直连变中转"></a><br>
      <strong>直连变中转</strong>　<a href="creators/xiaolin/explain.js#L255"><code>db12</code></a><br>
      <sub>把两端同步抬高，将原连线的中点向下拉出第三个节点，让内容沿新路径流动。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L318"><img width="100%" src="assets/xiaolin/sg06.gif" alt="横移点亮策略卡"></a><br>
      <strong>横移点亮策略卡</strong>　<a href="creators/xiaolin/patterns.js#L318"><code>sg06</code></a><br>
      <sub>连接带从左向右交接亮色，第二张卡片在镜头平移时揭晓。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L158"><img width="100%" src="assets/xiaolin/sg01.gif" alt="从港口分出两条航线"></a><br>
      <strong>从港口分出两条航线</strong>　<a href="creators/xiaolin/patterns.js#L158"><code>sg01</code></a><br>
      <sub>镜头推向港口，两条虚线错时展开，终点跟随岛岸移动。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L699"><img width="100%" src="assets/xiaolin/fx35.gif" alt="从事件特写拉回全程"></a><br>
      <strong>从事件特写拉回全程</strong>　<a href="creators/xiaolin/patterns.js#L699"><code>fx35</code></a><br>
      <sub>折线、标签与引线固定在同一平面，镜头掠过关键事件，再拉远看完整周期。</sub>
    </td>
  </tr>
</table>

<a id="xiaolin-share"></a>

### 量级与占比　`4`

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L377"><img width="100%" src="assets/xiaolin/ln01.gif" alt="量级拉远揭晓"></a><br>
      <strong>量级拉远揭晓</strong>　<a href="creators/xiaolin/explain.js#L377"><code>ln01</code></a><br>
      <sub>先并列两个参照圆，侧转带出模糊金圆。镜头急退后按数量的平方根重设半径。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L268"><img width="100%" src="assets/xiaolin/sg13.gif" alt="单柱逐层填色"></a><br>
      <strong>单柱逐层填色</strong>　<a href="creators/xiaolin/patterns.js#L268"><code>sg13</code></a><br>
      <sub>灰色底柱锁定总体高度，沿分界线依次显出色块、百分比与图例。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L207"><img width="100%" src="assets/xiaolin/mk06.gif" alt="饼图依次突出来源"></a><br>
      <strong>饼图依次突出来源</strong>　<a href="creators/xiaolin/markets.js#L207"><code>mk06</code></a><br>
      <sub>倾斜视角下保持扇区角度不变，背景褪色后让重点来源逐个亮起。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L228"><img width="100%" src="assets/xiaolin/sg03.gif" alt="扇区之间交接高亮"></a><br>
      <strong>扇区之间交接高亮</strong>　<a href="creators/xiaolin/patterns.js#L228"><code>sg03</code></a><br>
      <sub>先展示全貌，依次突出两个来源，最后恢复每块扇区的原色。</sub>
    </td>
  </tr>
</table>

<a id="xiaolin-numbers"></a>

### 数字与文字　`4`

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L137"><img width="100%" src="assets/xiaolin/mk03.gif" alt="旧值让位，新值点亮"></a><br>
      <strong>旧值让位，新值点亮</strong>　<a href="creators/xiaolin/markets.js#L137"><code>mk03</code></a><br>
      <sub>把旧比例缩小移到右上，新数值发光，稍后补上变化幅度。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L527"><img width="100%" src="assets/xiaolin/ln04.gif" alt="大数字与曲线叠色"></a><br>
      <strong>大数字与曲线叠色</strong>　<a href="creators/xiaolin/explain.js#L527"><code>ln04</code></a><br>
      <sub>将末项数值叠到原图上，用曲线下方的裁切区单独改变文字交叠部分的颜色。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L416"><img width="100%" src="assets/xiaolin/ln02.gif" alt="全称缩成关键词"></a><br>
      <strong>全称缩成关键词</strong>　<a href="creators/xiaolin/explain.js#L416"><code>ln02</code></a><br>
      <sub>把共同的字移到下一组位置，其余字逐层淡出。缩写越短，字号越大。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L189"><img width="100%" src="assets/xiaolin/db03.gif" alt="增长触顶"></a><br>
      <strong>增长触顶</strong>　<a href="creators/xiaolin/explain.js#L189"><code>db03</code></a><br>
      <sub>红线固定容量上限，弯箭头引出增长曲线，面积从左至右展开并在上限处截平。</sub>
    </td>
  </tr>
</table>

<a id="xiaolin-trends"></a>

### 趋势与拐点　`4`

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L585"><img width="100%" src="assets/xiaolin/fx09.gif" alt="斜色带标出上升通道"></a><br>
      <strong>斜色带标出上升通道</strong>　<a href="creators/xiaolin/markets.js#L585"><code>fx09</code></a><br>
      <sub>用用户选择的起止样本确定斜率，让带状多边形沿趋势展开。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L552"><img width="100%" src="assets/xiaolin/fx14.gif" alt="趋势带交给两个事件点"></a><br>
      <strong>趋势带交给两个事件点</strong>　<a href="creators/xiaolin/patterns.js#L552"><code>fx14</code></a><br>
      <sub>镜头退到长图，淡红趋势带沿曲线铺开。色带隐去后，两条细引线接到同一条注解。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L455"><img width="100%" src="assets/xiaolin/mk20.gif" alt="区间切换与突增定位"></a><br>
      <strong>区间切换与突增定位</strong>　<a href="creators/xiaolin/markets.js#L455"><code>mk20</code></a><br>
      <sub>用两段绿带标记预期区间，随后重新定标，用弯箭指向用量突变的起点。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L545"><img width="100%" src="assets/xiaolin/mk24.gif" alt="多条折线重排刻度"></a><br>
      <strong>多条折线重排刻度</strong>　<a href="creators/xiaolin/markets.js#L545"><code>mk24</code></a><br>
      <sub>每加入一条曲线就重算纵轴上限，按终点高度排列标签，最后铺上斜向范围色带。</sub>
    </td>
  </tr>
</table>

<a id="xiaolin-compare"></a>

### 多图对照　`4`

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L318"><img width="100%" src="assets/xiaolin/db19.gif" alt="单图展开对照"></a><br>
      <strong>单图展开对照</strong>　<a href="creators/xiaolin/explain.js#L318"><code>db19</code></a><br>
      <sub>左图标签由黄转红，整张图滑到一侧，再淡入柱形图并点亮第二个标签。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L504"><img width="100%" src="assets/xiaolin/ln03.gif" alt="面积图缩进四宫格"></a><br>
      <strong>面积图缩进四宫格</strong>　<a href="creators/xiaolin/explain.js#L504"><code>ln03</code></a><br>
      <sub>沿时间展开面积图，将超出阈值的部分染红，再把首图缩向左上方并依次补入三张图。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L616"><img width="100%" src="assets/xiaolin/fx23.gif" alt="同一块图板从线切到柱"></a><br>
      <strong>同一块图板从线切到柱</strong>　<a href="creators/xiaolin/patterns.js#L616"><code>fx23</code></a><br>
      <sub>保留图板的透视位置和转动速度，把趋势线、量程和标题一起换成柱图。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L497"><img width="100%" src="assets/xiaolin/mk21.gif" alt="柱形与折线双轴叠加"></a><br>
      <strong>柱形与折线双轴叠加</strong>　<a href="creators/xiaolin/markets.js#L497"><code>mk21</code></a><br>
      <sub>让月度柱形和周趋势共用横轴，柱顶数字随柱形升起，白色面板外的环境光交替变化。</sub>
    </td>
  </tr>
</table>

<a id="xiaolin-perspective"></a>

### 曲线与透视　`4`

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L595"><img width="100%" src="assets/xiaolin/fx19.gif" alt="叠入反向曲线"></a><br>
      <strong>叠入反向曲线</strong>　<a href="creators/xiaolin/patterns.js#L595"><code>fx19</code></a><br>
      <sub>下降线先占住画面，上升线与同色标签随后叠入，两条曲线共用横轴和量程。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L579"><img width="100%" src="assets/xiaolin/ln06.gif" alt="环绕多线对比图"></a><br>
      <strong>环绕多线对比图</strong>　<a href="creators/xiaolin/explain.js#L579"><code>ln06</code></a><br>
      <sub>图板、折线和标签使用同一组透视坐标。机位越过正面时，高亮最高的一条线。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L291"><img width="100%" src="assets/xiaolin/mk14.gif" alt="期限曲线缓慢展平"></a><br>
      <strong>期限曲线缓慢展平</strong>　<a href="creators/xiaolin/markets.js#L291"><code>mk14</code></a><br>
      <sub>投影线与端点共用同一个透视面，转动镜头时保持期限刻度对齐。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/markets.js#L324"><img width="100%" src="assets/xiaolin/mk15.gif" alt="标尺展开成时间网格"></a><br>
      <strong>标尺展开成时间网格</strong>　<a href="creators/xiaolin/markets.js#L324"><code>mk15</code></a><br>
      <sub>沿横轴向上铺开弯曲网格，侧转观察不同时间下的成本刻度。</sub>
    </td>
  </tr>
</table>

<a id="xiaolin-story"></a>

### 路径与时空　`4`

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/patterns.js#L442"><img width="100%" src="assets/xiaolin/fx08.gif" alt="弧形箭头接力"></a><br>
      <strong>弧形箭头接力</strong>　<a href="creators/xiaolin/patterns.js#L442"><code>fx08</code></a><br>
      <sub>每根箭头沿切线生长，第四张卡回到上方，前两步退暗。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L285"><img width="100%" src="assets/xiaolin/db17.gif" alt="双螺旋聚合"></a><br>
      <strong>双螺旋聚合</strong>　<a href="creators/xiaolin/explain.js#L285"><code>db17</code></a><br>
      <sub>两队票券绕同一个圆心向内铺开，角度决定朝向，距离决定大小。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L537"><img width="100%" src="assets/xiaolin/ln05.gif" alt="三层版本年表"></a><br>
      <strong>三层版本年表</strong>　<a href="creators/xiaolin/explain.js#L537"><code>ln05</code></a><br>
      <sub>把版本和年份分成三排，沿透视斜线平移。中排卡片更大、移动更快。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="creators/xiaolin/explain.js#L713"><img width="100%" src="assets/xiaolin/ln07.gif" alt="海岸线对位叠化"></a><br>
      <strong>海岸线对位叠化</strong>　<a href="creators/xiaolin/explain.js#L713"><code>ln07</code></a><br>
      <sub>两套矢量图共用海岸线，先把地貌换成街区底图，再向岛内推进。</sub>
    </td>
  </tr>
</table>

[↑ 回到动效目录](#gallery)　 ·　 [用自己的数据试试](#start)

<!-- gallery:end -->

<a id="start"></a>

## 快速上手

<details>
<summary><strong>先看 8 个示例的合辑</strong></summary>

![双线差额、饼图聚焦、航线分支、时间轴、走势标注、单列放大、路径改写和纵轴缩放](assets/preview.gif)

</details>

1. [下载 ZIP](https://github.com/refvideo/creator-motion/archive/refs/heads/main.zip) 并解压，双击 **`index.html`**。预览无需安装依赖或登录。
2. 搜索 **`db02`**，点「改数据」。把标题改成“半年的收入和成本”，点「应用数据」。
3. 拖动进度条查看两条线之间的差额。点「下载当前帧」保存图片，或「下载 JSON」保留改好的数据。

<details>
<summary><strong>用 Codex 或 Claude Code 改一段动画</strong></summary>

在仓库目录打开编程助手。可以先在 [RefVideo](https://refvideo.com/?utm_source=github&utm_medium=readme&utm_campaign=creator_motion&utm_content=guide) 找喜欢的镜头和节奏，再把模板编号、数据和要求一起发给它。

> 用 `xiaolin/db02` 做一段收支对比动画。参考 `examples/studio.json`，把两条线换成我提供的收入和成本，保留两线之间按差额填色的动作。检查单位、时间和标签，先给我看第 2.5 秒的画面，确认后导出 1080p MP4。

</details>

<a id="export"></a>

## 导出 MP4

准备好 Node.js 20+、FFmpeg（含 libx264）和中文字体。在仓库根目录运行下面的命令，试做一段 3 秒的收支动画。

```bash
npm ci
npm run render -- xiaolin/db02 --data examples/studio.json --out out/studio.mp4
```

默认输出 **1920 × 1080、30 fps、无声 H.264**。把 `examples/studio.json` 换成自己的 JSON 文件即可使用新数据。

<details>
<summary><strong>单帧预览、导出参数与常用命令</strong></summary>

```bash
# 列出模板编号、分类与时长
npm run list

# 取第 2.5 秒的画面
npm run render -- xiaolin/db02 --data examples/studio.json --at 2.5 --out out/check.png

# 导出可编辑的默认参数
node scripts/render.mjs xiaolin/db02 --dump > my-data.json

# 用新数据渲染一段轻量预览
npm run render -- xiaolin/db02 --data my-data.json --width 1280 --fps 24 --out out/demo.mp4

# 生成仓库的竖屏演示短片
node scripts/promo.mjs
```

- 参数可以只写要覆盖的字段。替换数组时请保留原长度，比例数据请核对总和。
- 文件已存在时换个文件名，或用 `--force` 覆盖。
- 中文显示成方框时，安装 Noto Sans CJK SC，或设置 `MOTION_FONT` 指向本机中文字体。
- 竖屏短片保存在 `out/creator-motion-teaser.mp4`。

</details>

## 贡献与许可

有想看的创作者或镜头？[推荐下一位博主](https://github.com/refvideo/creator-motion/issues/new)，附上公开作品链接和时间点。提交新模板可参考[贡献指南](CONTRIBUTING.md)。

[MIT 许可](LICENSE) 覆盖本仓库原创代码、文档和示例图。示例数据为虚构，地图为示意。创作者名称仅标明研究对象，项目独立制作，未获其背书。原视频、肖像、声音和商标不在本项目许可范围内。仓库不分发原片及截图。

灵感来自 [explainer-video](https://github.com/doorlessai/explainer-video)。模板使用独立的 Canvas 绘制代码，预览与导出都可在本地完成。

<p align="center"><a href="https://refvideo.com/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=creator_motion&amp;utm_content=footer"><strong>在 RefVideo 探索更多视频参考 ↗</strong></a>　 ·　 <a href="#top">回到顶部 ↑</a></p>
