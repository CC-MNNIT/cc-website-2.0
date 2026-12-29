'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  ['About', '/about'], ['Events', '/events'], ['Calendar', 'https://drive.google.com/file/d/1f7eJdgjX0p9CanHlK5bGkmdARIa4ErHZ/view'],
  ['Roadmaps', '/roadmaps'], ['Projects', '/projects'], ['Blog', '/blog'], ['Team', '/team'], ['Contact', '/contact'],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  const pathname = usePathname();

  const renderLink = ([name, url]: string[]) => url.startsWith('http')
    ? <a key={url} href={url} target="_blank" rel="noreferrer" onClick={closeMenu}>{name}</a>
    : <Link key={url} href={url} onClick={closeMenu} aria-current={pathname.startsWith(url) ? 'page' : undefined}>{name}</Link>;

  return (
    <header className="site-header dune-header">
      <div className="nav-shell">
        <Link href="/" className="brand" onClick={closeMenu}>
          <Image className="brand-logo" src="/images/logo/cclogo.webp" alt="" width={528} height={472} priority />
          <span className="brand-name">COMPUTER CODING CLUB<small>MNNIT ALLAHABAD</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(renderLink)}</nav>
        <a className="nav-join" href="https://discord.gg/EDv6fM5yUm" target="_blank" rel="noreferrer">Join the circle <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(renderLink)}<a href="https://discord.gg/EDv6fM5yUm" onClick={closeMenu}>Join the circle ↗</a></nav>}
    </header>
  );
}
