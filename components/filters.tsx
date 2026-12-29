'use client';
import { useMemo,useState } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
export type FilterItem={title:string;description?:string;href:string;meta?:string;tags?:string[];image?:string};
export default function Filters({items,placeholder='Search the archive',categories=[]}:{items:FilterItem[];placeholder?:string;categories?:string[]}){
 const [query,setQuery]=useState('');const [active,setActive]=useState('All');
 const filtered=useMemo(()=>items.filter(i=>(active==='All'||i.meta===active||i.tags?.includes(active))&&`${i.title} ${i.description||''} ${i.meta||''} ${(i.tags||[]).join(' ')}`.toLowerCase().includes(query.toLowerCase())),[items,query,active]);
 return <><div className="filter-bar"><label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={placeholder}/></label><div className="filter-chips">{['All',...categories].map(c=><button key={c} className={active===c?'active':''} onClick={()=>setActive(c)}>{c}</button>)}</div></div><div className="archive-grid">{filtered.map((item,i)=><Link href={item.href} className="archive-card" key={item.href}><span className="card-index">{String(i+1).padStart(2,'0')} / {String(filtered.length).padStart(2,'0')}</span>{item.image&&<div className="archive-card-visual"><Image src={item.image} alt="" fill sizes="(max-width:700px) 90vw, 40vw"/></div>}<div><span className="eyebrow">{item.meta||'CC ARCHIVE'}</span><h3>{item.title}</h3><p>{item.description}</p></div><span className="card-arrow"><ArrowUpRight/></span></Link>)}</div>{filtered.length===0&&<p className="empty-state">No entries found. Try another search.</p>}</>
}
