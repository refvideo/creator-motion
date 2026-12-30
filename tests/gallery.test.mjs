import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { library } from '../scripts/engine.mjs';
import { galleryMarkdown } from '../scripts/gallery.mjs';

test('README gallery includes each template once and its sources resolve', async () => {
  const readme = await readFile('README.md', 'utf8');
  const gallery = await galleryMarkdown(library);
  const saved = readme.split('<!-- gallery:start -->')[1].split('<!-- gallery:end -->')[0];
  assert.equal(saved.trim(), gallery.trim(), 'Run npm run showcase -- readme');
  const cards = [...gallery.matchAll(/<a href="([^"]+)"><img [^>]*src="assets\/(.+?)\.gif"/g)];
  assert.deepEqual(cards.map(c => c[2]).sort(), library.list().map(s => s.key).sort());
  for (const [, href, key] of cards) {
    const [file, line] = href.split('#L');
    const source = await readFile(file, 'utf8');
    const s = library.scenes.get(key);
    assert.equal(file, 'creators/' + s.owner + '/' + s.source);
    if (line) assert.ok(source.split('\n')[Number(line) - 1].includes(s.id));
    await access('assets/' + key + '.gif');
  }
  for (const [, id] of readme.matchAll(/href="#([^"]+)"/g))
    assert.ok(readme.includes('id="' + id + '"'), 'Missing anchor ' + id);
});

test('new scenes are listed even without a named section',async()=>{
  const c=library.creators.get('xiaolin');
  const preview = { list:library.list, creators:new Map([[c.id,{...c,collections:[]} ]]) };
  const markdown=await galleryMarkdown(preview);
  assert.ok(markdown.includes('xiaolin-more'));
  assert.equal(markdown.match(/<img /g).length,library.list().filter(s=>s.owner===c.id).length);
});
