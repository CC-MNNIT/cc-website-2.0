// oxlint-disable nextjs/no-page-custom-font, nextjs/google-font-display -- the root layout covers every page, and the URL sets display=swap
import type { Metadata } from 'next';
import './globals.css';
import './dune-theme.css';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import MotionProvider from '@/components/motion-provider';
export const metadata:Metadata={metadataBase:new URL('https://cc-club.in'),title:{default:'Computer Coding Club — MNNIT Allahabad',template:'%s — CC Club'},description:'A community of builders, problem solvers and curious minds at MNNIT Allahabad. Learn, build and grow together.',icons:{icon:'/images/logo/cclogo.webp'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap" /></head><body id="top"><MotionProvider/><Navigation/><main>{children}</main><Footer/></body></html>}
