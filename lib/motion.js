// Shared by the browser (including file://) and the Node renderer.
'use strict';
(() => {
  const creators = new Map(), scenes = new Map();
  const slug = /^[a-z][a-z0-9-]*$/;
  const isObject = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  function creator(info) {
    if (!slug.test(info.id) || creators.has(info.id) || !info.name || !info.files?.length)
      throw new Error('Invalid or duplicate creator: ' + info.id);
    if (info.files.some(f => !/^[a-z0-9-]+\.js$/.test(f))) throw new Error('Invalid filename');
    creators.set(info.id, info);
  }
  function add(owner, spec) {
    const key = owner + '/' + spec.id;
    if (!creators.has(owner) || !slug.test(spec.id) || scenes.has(key))
      throw new Error('Invalid or duplicate scene: ' + key);
    if (!spec.title || !spec.group || !spec.description || typeof spec.draw !== 'function' ||
        !Number.isFinite(spec.duration) || spec.duration <= 0 || !isObject(spec.data))
      throw new Error('Missing scene metadata: ' + key);
    const meta = creators.get(owner);
    const index = (meta.featured || []).indexOf(spec.id);
    scenes.set(key, { ...spec, owner, key, index, source: meta.sources?.[spec.id] });
  }
  function list() {
    return [...scenes.values()].sort((a, b) =>
      a.owner.localeCompare(b.owner) ||
      (a.index < 0 ? Infinity : a.index) - (b.index < 0 ? Infinity : b.index) ||
      a.id.localeCompare(b.id));
  }
  // Reject unknown fields. Templates may index and pair arrays by position.
  function merge(base, patch, path = 'data') {
    if (Array.isArray(base)) {
      if (!Array.isArray(patch) || patch.length !== base.length)
        throw new Error(path + ' 需要 ' + base.length + ' 项');
      return base.map((v,i) => merge(v, patch[i], path + '[' + i + ']'));
    }
    if (isObject(base)) {
      if (!isObject(patch)) throw new Error(path + ' 需要 JSON 对象');
      const result = structuredClone(base);
      for (const key of Object.keys(patch)) {
        if (!Object.hasOwn(base, key) || key === '__proto__')
          throw new Error('未知字段 ' + path + '.' + key);
        result[key] = merge(base[key], patch[key], path + '.' + key);
      }
      return result;
    }
    if (typeof patch !== typeof base || (typeof base === 'number' && !Number.isFinite(patch)) ||
        (typeof patch === 'string' && patch.length > 256))
      throw new Error(path + ' 类型或长度有误');
    return patch;
  }
  function frame(ctx, scene, time, data = scene.data) {
    ctx.save();
    try {
      ctx.setTransform(ctx.canvas.width / 960, 0, 0, ctx.canvas.height / 540, 0, 0);
      ctx.fillStyle = '#121821';
      ctx.fillRect(0, 0, 960, 540);
      ctx.beginPath();
      scene.draw(ctx, Math.max(0, Math.min(scene.duration, time)), data);
    } finally { ctx.restore(); }
  }
  function files() {
    return [...creators.values()].flatMap(c => c.files.map(f => 'creators/' + c.id + '/' + f));
  }
  globalThis.Motion = { creator, add, list, merge, frame, files, creators, scenes };
})();
