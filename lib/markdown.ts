import {marked} from 'marked';
export function renderMarkdown(md:string):string {
  let normalized=md.replace(/\]\(@\/([^)]+)\)/g,(_match,target)=>{const route=target.replace(/\/_index\.md$/,'').replace(/\.md$/,'');return `](/${route})`;}).replace(/\]\(\.\.\/([^)]+)\)/g,'](/$1)');
  const shortcodeMap:Record<string,string>={alert_info:'info',alert_success:'success',alert_warning:'warning',alert_error:'error'};
  for(const [tag,tone] of Object.entries(shortcodeMap)){
    const block=new RegExp(`\\{%\\s*<${tag}\\s*>\\s*%\\}([\\s\\S]*?)\\{%\\s*</${tag}\\s*>\\s*%\\}`,'g');
    normalized=normalized.replace(block,(_m,inner)=>`<aside class="content-callout callout-${tone}">${marked.parse(inner,{async:false,gfm:true})}</aside>`);
  }
  normalized=normalized.replace(/\{%\s*<collapse\s+title="([^"]+)"\s*>\s*%\}([\s\S]*?)\{%\s*<\/collapse\s*>\s*%\}/g,(_m,t,inner)=>`<details class="content-collapse"><summary>${t}</summary>${marked.parse(inner,{async:false,gfm:true})}</details>`);
  normalized=normalized.replace(/\{%\s*<badge_(\w+)\s*>\s*%\}/g,(_m,t)=>`<span class="content-badge badge-${t}">`).replace(/\{%\s*<\/badge_\w+\s*>\s*%\}/g,'</span>');
  normalized=normalized.replace(/\{%\s*<collapse\s+title="([^"]+)"\s*>\s*%\}/g,(_m,t)=>`<details class="content-collapse"><summary>${t}</summary>`).replace(/\{%\s*<\/collapse\s*>\s*%\}/g,'</details>');
  normalized=normalized.replace(/\{%\s*<mermaid\s*>\s*%\}([\s\S]*?)\{%\s*<\/mermaid\s*>\s*%\}/g,(_m,source)=>`<div class="mermaid">${source.trim().replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r?\n/g,'&#10;')}</div>`);
  normalized=normalized.replace(/\{%\s*<math\s*>\s*%\}/g,'<span class="math-inline">').replace(/\{%\s*<\/math\s*>\s*%\}/g,'</span>');
  normalized=normalized.replace(/\{\{<\s*pretty_link\s+([^>]+?)\s*\/?>\}\}/g,(_m,attrs)=>{const attr=(name:string)=>attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1]||'';const url=attr('url'),title=attr('title')||url,description=attr('description');return `<a class="pretty-link-card" href="${url}" target="_blank" rel="noopener noreferrer"><span class="pretty-link-title">${title}</span>${description?`<span class="pretty-link-description">${description}</span>`:''}<span class="pretty-link-open">OPEN RESOURCE ↗</span></a>`;});
  normalized=normalized.replace(/\{\{<\s*image\s+([^>]+?)\s*\/?>\}\}/g,(_m,attrs)=>{const attr=(name:string)=>attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1]||'';const src=attr('src'),alt=attr('alt'),cls=attr('class');return `<img src="${src}" alt="${alt}" class="${cls}" loading="lazy">`;});
  // Scripts stay inert in the HTML and are started once by <Markdown/>.
  return (marked.parse(normalized,{async:false, gfm:true}) as string).replace(/<script>/g,'<script type="text/deferred">');
}
