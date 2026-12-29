import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import MotionProvider from '@/components/motion-provider';
export const metadata:Metadata={metadataBase:new URL('https://cc-club.in'),title:{default:'Computer Coding Club — MNNIT Allahabad',template:'%s — CC Club'},description:'A community of builders, problem solvers and curious minds at MNNIT Allahabad. Learn, build and grow together.',icons:{icon:'/favicon.ico'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body id="top"><MotionProvider/><Navigation/><main>{children}</main><Footer/></body></html>}
