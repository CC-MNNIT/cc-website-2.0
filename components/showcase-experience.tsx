'use client';
import {useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight,Sparkles} from 'lucide-react';
import {imagePath} from '@/lib/assets';
const fallback=['landing/events/hack36.webp','landing/events/contrihub.webp','landing/events/webster.webp','landing/events/classes.webp'];
export default function ShowcaseExperience({tabs}:{tabs:any[]}){
 const [active,setActive]=useState(0);const current=tabs[active]||tabs[0];if(!current)return null;
 return <div className="showcase-grid"><div className="showcase-copy" data-reveal><span className="eyebrow">THE CC EXPERIENCE</span><h2>Make space<br/>for <em>possibility.</em></h2><p key={`description-${active}`} className="showcase-description">{current.description}</p><Link href="/team" className="under-link">Meet the people <ArrowUpRight size={15}/></Link><div className="showcase-tabs">{tabs.map((tab:any,i:number)=><button key={tab.name} className={active===i?'active':''} aria-pressed={active===i} onClick={()=>setActive(i)}><span>0{i+1}</span>{tab.name}<ArrowUpRight size={13}/></button>)}</div></div><div className="showcase-visual" data-reveal><div key={`photo-${active}`} className="showcase-photo" style={{backgroundImage:`url('${imagePath(fallback[active%fallback.length])}')`}}/><div className="showcase-stamp"><Sparkles size={18}/><span>BUILT BY<br/>THE CURIOUS</span></div><div key={`feature-${active}`} className="showcase-feature"><span className="eyebrow">{current.name}</span><h3>{current.title}</h3></div><div className="showcase-caption">A COMMUNITY IN MOTION <span>— 00{active+1}</span></div></div></div>
}
