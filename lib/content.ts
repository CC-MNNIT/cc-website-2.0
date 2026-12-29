import fs from 'node:fs';
import path from 'node:path';
import TOML from '@iarna/toml';

const ROOT = path.join(process.cwd(), 'lib/content-source');
export type Page = { slug:string; file:string; title:string; description?:string; date?:string; extra?:Record<string, any>; taxonomies?:Record<string,string[]>; body:string; raw:string; section:string; year?:string };
function parseFile(file:string, section:string):Page {
  const raw=fs.readFileSync(file,'utf8');
  const match=raw.match(/^\+\+\+\s*\n([\s\S]*?)\n\+\+\+\s*\n?([\s\S]*)$/);
  const front=match ? TOML.parse(match[1]) as Record<string,any> : {};
  const rel=path.relative(path.join(ROOT,section),file).replace(/\\/g,'/').replace(/\.md$/,'');
  const parsedDate=front.date instanceof Date ? front.date.toISOString().slice(0,10) : front.date ? String(front.date) : undefined;
  return {slug:rel,file,title:front.title || path.basename(file,'.md'),description:front.description,date:parsedDate,extra:front.extra || {},taxonomies:front.taxonomies||{},body:match?.[2] || raw,raw,section,year:rel.includes('/')?rel.split('/')[0]:undefined};
}
function walk(dir:string):string[] { if(!fs.existsSync(dir)) return []; return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):(e.name.endsWith('.md')&&!e.name.startsWith('_')?[path.join(dir,e.name)]:[])); }
export function getPages(section:string):Page[] { return walk(path.join(ROOT,section)).map(f=>parseFile(f,section)).sort((a,b)=>(b.date||'').localeCompare(a.date||'')); }
export function getPage(section:string, slug:string):Page|undefined { return getPages(section).find(p=>p.slug===slug); }
export function getSectionIndex(section:string):Page|undefined { const file=path.join(ROOT,section,'_index.md'); return fs.existsSync(file) ? parseFile(file,section) : undefined; }
export function getHomeConfig():Record<string,any> { const file=path.join(ROOT,'_index.md'); const raw=fs.readFileSync(file,'utf8'); const m=raw.match(/^\+\+\+\s*\n([\s\S]*?)\n\+\+\+/); return m ? TOML.parse(m[1]) as Record<string,any> : {}; }
export function getTeam():Record<string,any> { return TOML.parse(fs.readFileSync(path.join(process.cwd(),'lib/team.toml'),'utf8')) as Record<string,any>; }
export function getProjects():any[] { return (TOML.parse(fs.readFileSync(path.join(process.cwd(),'lib/projects.toml'),'utf8')) as any).projects || []; }
export {imagePath} from './assets';
