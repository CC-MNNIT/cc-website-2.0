import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Instagram, Linkedin, Github, MessageCircle } from 'lucide-react';

// Fixed at build time: the site is static.
const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer dune-footer">
      <div className="footer-dune" aria-hidden="true" />
      <div className="footer-top">
        <div className="footer-identity"><div className="footer-brand"><Image src="/images/logo/cclogo.webp" alt="Computer Coding Club, MNNIT Allahabad" width={528} height={472} /></div><p>Curiosity is our starting point.<br />Building what comes next, together.</p></div>
        <div className="footer-links"><span className="eyebrow">EXPLORE</span><Link href="/about">About</Link><Link href="/events">Events</Link><Link href="/roadmaps">Roadmaps</Link><Link href="/projects">Projects</Link><Link href="/blog">Journal</Link></div>
        <div className="footer-links"><span className="eyebrow">FIND US</span><a href="mailto:computer.club@mnnit.ac.in">computer.club@mnnit.ac.in</a><span>MNNIT Allahabad, Prayagraj</span><div className="socials"><a href="https://www.linkedin.com/company/computer-coding-club-mnnit/" aria-label="LinkedIn"><Linkedin /></a><a href="https://www.instagram.com/cc.club.mnnit/" aria-label="Instagram"><Instagram /></a><a href="https://github.com/CC-MNNIT" aria-label="GitHub"><Github /></a><a href="https://discord.gg/EDv6fM5yUm" aria-label="Discord"><MessageCircle /></a></div></div>
      </div>
      <div className="footer-bottom"><span>© {year} COMPUTER CODING CLUB · MNNIT</span><span>MADE WITH INTENT. BUILT TO LAST.</span><a href="#top">BACK TO TOP <ArrowUpRight size={12} /></a></div>
    </footer>
  );
}
