# 添加下一位创作者

欢迎提交 AI、财经、科技、知识科普等方向的图解动效。也可以在 Issues 里直接推荐一个值得研究的镜头，附上作者、公开作品链接、时间点和想讲清的问题。

## 最小贡献

1. 新建 `creators/<slug>/`，使用小写字母、数字和短横线。把公开出处、原片时间段、画面观察、实现思路写进 `NOTES.md`。
2. 在 `creators/index.js` 追加创作者登记。每个目录独立维护自己的文件名、模板编号、推荐顺序和源码映射。
3. 在对应 JS 文件的闭包内用 `Motion.add` 注册模板。所有示例数据放进 `data`，让页面和命令行都能修改。
4. 运行 `npm ci`、`npm test` 和 `npm run showcase -- your-name/rise readme`。用本地 index.html 拖动进度，检查中间状态和小屏可读性。提交源码、笔记及生成的 GIF 和 WebP。

```js
Motion.creator({
  id: 'your-name', name: '创作者名',
  files: ['charts.js'], featured: ['rise'],
  notes: 'creators/your-name/NOTES.md',
  sources: {rise: 'charts.js'}
});
```

```js
(() => {
  Motion.add('your-name', {
    id: 'rise', title: '从基线生长', group: '柱形',
    description: '按序抬高三根柱子，共用同一条基线。',
    duration: 3, data: {heights: [90, 230, 340]},
    draw(ctx, t, data) {
      ctx.fillStyle = '#66ddc2';
      data.heights.forEach((h, i) => {
        const u = Math.min(1, Math.max(0, t - i * .25));
        ctx.fillRect(200 + i * 200, 460, 140, -h * u * u * (3 - 2 * u));
      });
    }
  });
})();
```

## README 图库

运行 `npm run showcase -- readme` 可只更新图库，无需重画动图。按 `featured` 的顺序展示精选镜头，再按可选的 `collections` 分组。每组依次填写链接锚点、展示名称和模板编号，例如 `['share', '量级与占比', ['pie', 'scale']]`。没分组的模板自动收进「更多动效」。同一编号只填一次。

## 约定

- 画布坐标始终为 960 × 540，时间以秒计，渲染器控制输出尺寸。任何时刻都能从零画出完整一帧。避免依赖 DOM、网络、系统时钟、上一帧或无种子的随机数。
- 每个模板用唯一的 `作者目录/镜头编号` 定位。推荐分类包括折线、柱形、占比、标注、数字、表格、关系、地图、时间和结构。
- 投稿须能按 MIT 授权。请提交自己写的绘制代码和自拟的例子。引用原作使用作者发布链接及时间点，避免上传原帧、剪辑、声音、肖像、商标或未获授权的素材。
- 保持离线可用。示例不读取本机私有资料，不添加访问统计或第三方追踪。提交前确认样片、导出目录与本机配置没有混入。
