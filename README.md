# Creator Motion · 创作者动效库

**把视频里的好动效，变成可以换数据的代码。** 先从小Lin说的图表讲解开始，收录 36 个可运行的 Canvas 模板、104 段分镜笔记。MIT 开源。

[**用 RefVideo 找视频参考 ↗**](https://refvideo.com/?utm_source=github&utm_medium=readme&utm_campaign=creator_motion)　·　[看 36 个动图](#gallery)　·　[下载全部模板](https://github.com/refvideo/creator-motion/archive/refs/heads/main.zip)　·　[导出 MP4](#导出-mp4)　·　[贡献下一位博主](CONTRIBUTING.md)

![双线差额、饼图聚焦、航线分支、时间轴、走势标注、单列放大、路径改写和纵轴缩放](assets/preview.gif)

想看效果，往下滑。想改成自己的视频，下载 ZIP 后解压，双击 **index.html**，选一个镜头，改标题和数字，点「应用数据」。预览无需安装环境、登录或 API Key。

<details>
<summary><strong>交给 Codex 或 Claude Code 改</strong></summary>


在仓库目录里打开 Codex、Claude Code 或其他编程助手，试试这条指令。

> 打开 xiaolin/db02 双线差额模板，先看默认数据。把 examples/studio.json 改成我的业务数据。保留两条线之间按差额填色的动作，检查标签和单位。先给我看 2.5 秒的定帧，确认后导出 1080p MP4。

用 [RefVideo](https://refvideo.com/?utm_source=github&utm_medium=readme&utm_campaign=creator_motion) 找更多视频参考和镜头节奏，再从下面挑一个能讲清楚数据关系的模板。

</details>

## 导出 MP4

需要 Node.js 20+、FFmpeg（含 libx264）和中文字体。在仓库根目录运行。

```bash
npm ci
npm run list
npm run render -- xiaolin/db02 --data examples/studio.json --at 2.5 --out out/check.png
npm run render -- xiaolin/db02 --data examples/studio.json --out out/studio.mp4
```

默认输出 1920 × 1080、30 fps、无声 H.264。用 `--width 1280 --fps 24` 导出轻量样片。文件已存在时请换名或明确加 `--force`。中文显示成方框时，可安装 Noto Sans CJK SC，或设置 `MOTION_FONT` 指向本机中文字体。

```bash
node scripts/render.mjs xiaolin/db02 --dump > my-data.json
```

上面的命令会导出完整参数。也可以从预览页下载 JSON。可以只改需要的字段。为了保持一一对应，替换数组时保留原长度，比例数据自行核对总和。

要重做项目的竖屏演示短片，运行 `node scripts/promo.mjs`，成片保存在 `out/creator-motion-teaser.mp4`。

<a id="gallery"></a>

<!-- gallery:start -->

## 小Lin说 · 36 个模板

[原作出处及分镜笔记](creators/xiaolin/NOTES.md) · 点击任意动图查看实现。

### 先看这 12 个动作

| **双线差额填充** · `db02` | **锁定末列分段圈注** · `sg10` |
| :--- | :--- |
| [![双线差额填充](assets/xiaolin/db02.gif)](creators/xiaolin/explain.js#L148) | [![锁定末列分段圈注](assets/xiaolin/sg10.gif)](creators/xiaolin/patterns.js#L376) |
| 先撤下说明卡，再按每个时点两条线的高差绘制竖条，交叉后换色。 | 旋转整张堆叠柱图，其他列退灰，再推近末列依次圈出两种来源。 |

| **同一饼图三次换焦点** · `mk12` | **大区间退成风险窄带** · `fx10` |
| :--- | :--- |
| [![同一饼图三次换焦点](assets/xiaolin/mk12.gif)](creators/xiaolin/markets.js#L237) | [![大区间退成风险窄带](assets/xiaolin/fx10.gif)](creators/xiaolin/markets.js#L605) |
| 依次突出单项、两项合计和最大项，标签和扇区同步变色。 | 两块浅黄色背景同步淡出，只留下覆盖异常时段的红色窄带。 |

| **跨图保留同一段时间窗** · `fx26` | **极值压低旧线** · `fx30` |
| :--- | :--- |
| [![跨图保留同一段时间窗](assets/xiaolin/fx26.gif)](creators/xiaolin/patterns.js#L642) | [![极值压低旧线](assets/xiaolin/fx30.gif)](creators/xiaolin/patterns.js#L670) |
| 浅青底色固定在同一日期范围，密柱换成宽柱，负值落到新零线下方。 | 第三条折线加入时扩大纵轴量程，前两组数据保持原值，视觉上同时向底部收缩。 |

| **横移逐个识别波形** · `mk19` | **榜单推近与换行聚焦** · `mk05` |
| :--- | :--- |
| [![横移逐个识别波形](assets/xiaolin/mk19.gif)](creators/xiaolin/markets.js#L390) | [![榜单推近与换行聚焦](assets/xiaolin/mk05.gif)](creators/xiaolin/markets.js#L164) |
| 把蜡烛、通道线与中文注释绑定到同一走势上，镜头沿走势向右移动。 | 按榜首定位放大整张表，再让黄色高亮条沿行距移动。 |

| **直连变中转** · `db12` | **横移点亮策略卡** · `sg06` |
| :--- | :--- |
| [![直连变中转](assets/xiaolin/db12.gif)](creators/xiaolin/explain.js#L255) | [![横移点亮策略卡](assets/xiaolin/sg06.gif)](creators/xiaolin/patterns.js#L318) |
| 把两端同步抬高，将原连线的中点向下拉出第三个节点，让内容沿新路径流动。 | 连接带从左向右交接亮色，第二张卡片在镜头平移时揭晓。 |

| **从港口分出两条航线** · `sg01` | **从事件特写拉回全程** · `fx35` |
| :--- | :--- |
| [![从港口分出两条航线](assets/xiaolin/sg01.gif)](creators/xiaolin/patterns.js#L158) | [![从事件特写拉回全程](assets/xiaolin/fx35.gif)](creators/xiaolin/patterns.js#L699) |
| 镜头推向港口，两条虚线错时展开，终点跟随岛岸移动。 | 折线、标签与引线固定在同一平面，镜头掠过关键事件，再拉远看完整周期。 |

### 更多图表与转场

| **增长触顶** · `db03` | **双螺旋聚合** · `db17` |
| :--- | :--- |
| [![增长触顶](assets/xiaolin/db03.gif)](creators/xiaolin/explain.js#L189) | [![双螺旋聚合](assets/xiaolin/db17.gif)](creators/xiaolin/explain.js#L285) |
| 红线固定容量上限，弯箭头引出增长曲线，面积从左至右展开并在上限处截平。 | 两队票券绕同一个圆心向内铺开，角度决定朝向，距离决定大小。 |

| **单图展开对照** · `db19` | **弧形箭头接力** · `fx08` |
| :--- | :--- |
| [![单图展开对照](assets/xiaolin/db19.gif)](creators/xiaolin/explain.js#L318) | [![弧形箭头接力](assets/xiaolin/fx08.gif)](creators/xiaolin/patterns.js#L442) |
| 左图标签由黄转红，整张图滑到一侧，再淡入柱形图并点亮第二个标签。 | 每根箭头沿切线生长，第四张卡回到上方，前两步退暗。 |

| **斜色带标出上升通道** · `fx09` | **趋势带交给两个事件点** · `fx14` |
| :--- | :--- |
| [![斜色带标出上升通道](assets/xiaolin/fx09.gif)](creators/xiaolin/markets.js#L585) | [![趋势带交给两个事件点](assets/xiaolin/fx14.gif)](creators/xiaolin/patterns.js#L552) |
| 用用户选择的起止样本确定斜率，让带状多边形沿趋势展开。 | 镜头退到长图，淡红趋势带沿曲线铺开。色带隐去后，两条细引线接到同一条注解。 |

| **叠入反向曲线** · `fx19` | **同一块图板从线切到柱** · `fx23` |
| :--- | :--- |
| [![叠入反向曲线](assets/xiaolin/fx19.gif)](creators/xiaolin/patterns.js#L595) | [![同一块图板从线切到柱](assets/xiaolin/fx23.gif)](creators/xiaolin/patterns.js#L616) |
| 下降线先占住画面，上升线与同色标签随后叠入，两条曲线共用横轴和量程。 | 保留图板的透视位置和转动速度，把趋势线、量程和标题一起换成柱图。 |

| **量级拉远揭晓** · `ln01` | **全称缩成关键词** · `ln02` |
| :--- | :--- |
| [![量级拉远揭晓](assets/xiaolin/ln01.gif)](creators/xiaolin/explain.js#L377) | [![全称缩成关键词](assets/xiaolin/ln02.gif)](creators/xiaolin/explain.js#L416) |
| 先并列两个参照圆，侧转带出模糊金圆。镜头急退后按数量的平方根重设半径。 | 把共同的字移到下一组位置，其余字逐层淡出。缩写越短，字号越大。 |

| **面积图缩进四宫格** · `ln03` | **大数字与曲线叠色** · `ln04` |
| :--- | :--- |
| [![面积图缩进四宫格](assets/xiaolin/ln03.gif)](creators/xiaolin/explain.js#L504) | [![大数字与曲线叠色](assets/xiaolin/ln04.gif)](creators/xiaolin/explain.js#L527) |
| 沿时间展开面积图，将超出阈值的部分染红，再把首图缩向左上方并依次补入三张图。 | 将末项数值叠到原图上，用曲线下方的裁切区单独改变文字交叠部分的颜色。 |

| **三层版本年表** · `ln05` | **环绕多线对比图** · `ln06` |
| :--- | :--- |
| [![三层版本年表](assets/xiaolin/ln05.gif)](creators/xiaolin/explain.js#L537) | [![环绕多线对比图](assets/xiaolin/ln06.gif)](creators/xiaolin/explain.js#L579) |
| 把版本和年份分成三排，沿透视斜线平移。中排卡片更大、移动更快。 | 图板、折线和标签使用同一组透视坐标。机位越过正面时，高亮最高的一条线。 |

| **海岸线对位叠化** · `ln07` | **旧值让位，新值点亮** · `mk03` |
| :--- | :--- |
| [![海岸线对位叠化](assets/xiaolin/ln07.gif)](creators/xiaolin/explain.js#L713) | [![旧值让位，新值点亮](assets/xiaolin/mk03.gif)](creators/xiaolin/markets.js#L137) |
| 两套矢量图共用海岸线，先把地貌换成街区底图，再向岛内推进。 | 把旧比例缩小移到右上，新数值发光，稍后补上变化幅度。 |

| **饼图依次突出来源** · `mk06` | **期限曲线缓慢展平** · `mk14` |
| :--- | :--- |
| [![饼图依次突出来源](assets/xiaolin/mk06.gif)](creators/xiaolin/markets.js#L207) | [![期限曲线缓慢展平](assets/xiaolin/mk14.gif)](creators/xiaolin/markets.js#L291) |
| 倾斜视角下保持扇区角度不变，背景褪色后让重点来源逐个亮起。 | 投影线与端点共用同一个透视面，转动镜头时保持期限刻度对齐。 |

| **标尺展开成时间网格** · `mk15` | **区间切换与突增定位** · `mk20` |
| :--- | :--- |
| [![标尺展开成时间网格](assets/xiaolin/mk15.gif)](creators/xiaolin/markets.js#L324) | [![区间切换与突增定位](assets/xiaolin/mk20.gif)](creators/xiaolin/markets.js#L455) |
| 沿横轴向上铺开弯曲网格，侧转观察不同时间下的成本刻度。 | 用两段绿带标记预期区间，随后重新定标，用弯箭指向用量突变的起点。 |

| **柱形与折线双轴叠加** · `mk21` | **多条折线重排刻度** · `mk24` |
| :--- | :--- |
| [![柱形与折线双轴叠加](assets/xiaolin/mk21.gif)](creators/xiaolin/markets.js#L497) | [![多条折线重排刻度](assets/xiaolin/mk24.gif)](creators/xiaolin/markets.js#L545) |
| 让月度柱形和周趋势共用横轴，柱顶数字随柱形升起，白色面板外的环境光交替变化。 | 每加入一条曲线就重算纵轴上限，按终点高度排列标签，最后铺上斜向范围色带。 |

| **扇区之间交接高亮** · `sg03` | **单柱逐层填色** · `sg13` |
| :--- | :--- |
| [![扇区之间交接高亮](assets/xiaolin/sg03.gif)](creators/xiaolin/patterns.js#L228) | [![单柱逐层填色](assets/xiaolin/sg13.gif)](creators/xiaolin/patterns.js#L268) |
| 先展示全貌，依次突出两个来源，最后恢复每块扇区的原色。 | 灰色底柱锁定总体高度，沿分界线依次显出色块、百分比与图例。 |

<!-- gallery:end -->

## 关于来源和许可

[MIT](LICENSE) 适用于本仓库原创代码、文档和示例图。示例数值均为虚构，地图为示意。创作者名称只用于标明研究对象，项目独立制作，未获其背书。原视频、人物肖像、声音和商标不在本项目许可范围内。仓库不分发原视频及截图。

灵感来自 [explainer-video](https://github.com/doorlessai/explainer-video) 的可运行动效目录。这里使用独立的 Canvas 绘制代码，离线预览和导出都无需调用 RefVideo 服务。

[RefVideo 官网](https://refvideo.com/) · [投稿指南](CONTRIBUTING.md) · [English quick start](docs/english.md)
