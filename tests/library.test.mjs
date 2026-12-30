import {test} from 'node:test';
import assert from 'node:assert/strict';
import {access,readFile} from 'node:fs/promises';
import {library as lib, surface} from '../scripts/engine.mjs';
import {createHash} from 'node:crypto';
const hash = c=>createHash('sha256').update(c.data()).digest('hex');
test('creator manifests reference registered templates',async()=>{
  assert.ok(lib.creators.size);
  for(const c of lib.creators.values()) {
    await access(c.notes);
    for (const id of [...c.featured, ...Object.keys(c.sources)]) assert.ok(lib.scenes.has(c.id+'/'+id));
    assert.equal(new Set(c.featured).size,c.featured.length);
  }
});
test('allow partial overrides without mutating the defaults',()=>{
  const d=lib.scenes.get('xiaolin/db02').data;
  const value=lib.merge(d,{title:'示例'});
  assert.equal(value.title,'示例');
  assert.notEqual(d.title,'示例');
  assert.throws(()=>lib.merge(d,{missing:1}));
  assert.throws(()=>lib.merge(d,{names:['one']}));
  assert.throws(()=>lib.merge(d,{title:4}));
  assert.throws(()=>lib.merge(d,JSON.parse('{"__proto__":{}}')));
});
for(const s of lib.list()) test(s.key+' draws repeatable frames and can seek backwards',async()=>{
  const path='creators/'+s.owner+'/'+s.source;
  const src=await readFile(path,'utf8');
  assert.ok(src.includes(s.id),path);
  const {canvas,ctx}=surface(480);
  const input=structuredClone(s.data);
  const render=f=>{lib.frame(ctx,s,s.duration*f,input);return hash(canvas)};
  const a=render(.17);
  assert.ok(new Set([a,render(0),render(.45),render(.68),render(.95),render(1)]).size>=2,'No motion');
  assert.equal(render(.17),a);
  assert.deepEqual(input,s.data);
});
