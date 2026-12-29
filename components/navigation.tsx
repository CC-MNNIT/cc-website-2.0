'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
const links=[['About','/about'],['Events','/events'],['Calendar','https://drive.google.com/file/d/1f7eJdgjX0p9CanHlK5bGkmdARIa4ErHZ/view'],['Roadmaps','/roadmaps'],['Projects','/projects'],['Blog','/blog'],['Team','/team'],['Contact','/contact']];
export default function Navigation(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="nav-shell"><Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">CC<span>.</span></span><span className="brand-name">COMPUTER CODING CLUB<small>MNNIT ALLAHABAD</small></span></Link><nav className="desktop-nav">{links.map(([n,u])=>u.startsWith('http')?<a key={u} href={u} target="_blank" rel="noreferrer">{n}</a>:<Link key={u} href={u}>{n}</Link>)}</nav><a className="nav-join" href="https://discord.gg/EDv6fM5yUm" target="_blank" rel="noreferrer">Join the circle <ArrowUpRight size={14}/></a><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>{open&&<nav className="mobile-nav">{links.map(([n,u])=>u.startsWith('http')?<a key={u} href={u} target="_blank" rel="noreferrer">{n}</a>:<Link key={u} href={u} onClick={()=>setOpen(false)}>{n}</Link>)}<a href="https://discord.gg/EDv6fM5yUm">Join the circle ↗</a></nav>}</header>
}
