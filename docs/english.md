# Creator Motion

Editable Canvas motion graphics for explainers. The first collection studies 104 moments in three videos by 小Lin说 and includes 36 original, playable examples. More creators can be added independently.

Download and unzip the repository, then open `index.html` in a modern browser. Filter by creator or topic, scrub the timeline, and edit the example data. All rendering runs locally. See the [animated catalog](../README.md) and [contribution guide](../CONTRIBUTING.md).

To export a silent H.264 video, install Node.js 20+, FFmpeg with libx264, and a Chinese font such as Noto Sans CJK SC.

```sh
npm ci
npm run list
npm run render -- xiaolin/db02 --data examples/studio.json --out out/studio.mp4
```

Each example uses synthetic data. Creator names identify the works studied. No endorsement is implied. The [MIT license](../LICENSE) covers this project's original code, documentation and examples. Third-party videos, names, voices and likenesses remain with their respective owners.

Find more video references on [RefVideo](https://refvideo.com/?utm_source=github&utm_medium=docs&utm_campaign=creator_motion).
