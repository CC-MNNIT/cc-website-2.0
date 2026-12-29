'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function MotionProvider(){
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const lenis=new Lenis({duration:1.15, smoothWheel:true, wheelMultiplier:0.85});
    lenis.on('scroll',ScrollTrigger.update);
    const tick=(time:number)=>lenis.raf(time*1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    const ctx=gsap.context(()=>{
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el)=>gsap.fromTo(el,{y:42,opacity:0},{y:0,opacity:1,duration:0.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el=>gsap.to(el,{yPercent:-12,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}}));
    });
    return ()=>{ctx.revert();gsap.ticker.remove(tick);lenis.destroy();};
  },[]);
  return null;
}
