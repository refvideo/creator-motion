// GitHub displays each pair in one row. Keep the gallery independent of the
// renderer so new collections can rebuild the README without regenerating GIFs.
import {readFile} from 'node:fs/promises';

const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');

function sectionsFor(creator, items) {
  const available = new Map(items.map(s => [s.id,s]));
  const groups = [];
  const take = (slug,title,ids) => {
    if (!ids.length) return;
    const scenes = ids.map(id => {
      const s = available.get(id);
      if (!s) throw new Error('Unknown or repeated gallery ID: '+creator.id+'/'+id);
      available.delete(id);
      return s;
    });
    groups.push({anchor:creator.id+'-'+slug,title,scenes});
  };
  take('picks','精选',creator.featured || []);
  for (const [slug,title,ids] of creator.collections || []) take(slug,title,ids);
  take('more','更多动效',[...available.keys()]);
  if (new Set(groups.map(g=>g.anchor)).size!==groups.length)
    throw new Error('Duplicate gallery anchor for '+creator.id);
  return groups;
}

async function card(s) {
  const file='creators/'+s.owner+'/'+s.source;
  const source=await readFile(file,'utf8');
  const idPattern=new RegExp("\\bid\\s*:\\s*['\"]"+s.id+"['\"]");
  const line=source.split('\n').findIndex(row=>idPattern.test(row));
  const url=file+(line<0?'':'#L'+(line+1));
  const title=escape(s.title);
  return [
    '    <td width="50%" valign="top">',
    '      <a href="'+url+'"><img width="100%" src="assets/'+s.key+'.gif" alt="'+title+'"></a><br>',
    '      <strong>'+title+'</strong>　<a href="'+url+'"><code>'+s.id+'</code></a><br>',
    '      <sub>'+escape(s.description)+'</sub>',
    '    </td>'
  ].join('\n');
}

export async function galleryMarkdown(library) {
  const lines = [];
  const creators=[...library.creators.values()];
  if(creators.length>1) {
    lines.push(creators.map(c=>'['+c.name+'](#creator-'+c.id+')').join('　 ·　 '),'');
  }
  for(const creator of creators) {
    const items = library.list().filter(o=>o.owner===creator.id);
    const groups = sectionsFor(creator,items);
    const notes=await readFile(creator.notes,'utf8');
    const count=notes.split('\n').filter(line=>/^\| \d+:\d+/.test(line)).length;
    const noteText=(count ? count+' 段' : '')+'分镜笔记';
    const nav=groups.map(g=>'<a href="#'+g.anchor+'">'+escape(g.title)+'</a>');
    lines.push('<a id="creator-'+creator.id+'"></a>','',
      '## '+creator.name+' · '+items.length+' 个动效模板','',
      '点击动图或编号查看源码。['+noteText+']('+creator.notes+')记录了原片出处、时间点和实现思路。','',
      '<p>'+nav.join(' &nbsp;·&nbsp; ')+'</p>','');
    for (const g of groups) {
      lines.push('<a id="'+g.anchor+'"></a>','',
        '### '+g.title+'　`'+g.scenes.length+'`','','<table>');
      for(let i=0;i<g.scenes.length;i+=2) {
        lines.push('  <tr>',...await Promise.all(g.scenes.slice(i,i+2).map(card)),'  </tr>');
      }
      lines.push('</table>','');
    }
    lines.push('[↑ 回到动效目录](#gallery)　 ·　 [用自己的数据试试](#start)','');
  }
  return lines.join('\n');
}
