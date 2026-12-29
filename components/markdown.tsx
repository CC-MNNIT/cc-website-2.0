'use client';
import { useEffect, useRef } from 'react';
import { renderMarkdown } from '@/lib/markdown';
import 'katex/dist/katex.min.css';
export default function Markdown({content}:{content:string}){
 const ref=useRef<HTMLElement>(null);
 useEffect(()=>{
  let alive=true;
  const root=ref.current;if(!root)return;
  root.querySelectorAll('script[type="text/deferred"]').forEach(inert=>{const live=document.createElement('script');live.textContent=inert.textContent;inert.replaceWith(live);});
  const mathNodes=root.querySelectorAll<HTMLElement>('.math-inline');
  if(mathNodes.length){import('katex').then(({default:katex})=>{if(!alive)return;mathNodes.forEach(node=>{try{katex.render(node.textContent||'',node,{throwOnError:false,strict:'ignore'});}catch{}});});}
  const diagrams=root.querySelectorAll<HTMLElement>('.mermaid');
  if(diagrams.length){Promise.all([import('mermaid'),import('d3-transition')]).then(([{default:mermaid}])=>{if(!alive)return;mermaid.initialize({startOnLoad:false,theme:'base',themeVariables:{primaryColor:'#e4d3b5',primaryTextColor:'#211d17',primaryBorderColor:'#9c704b',lineColor:'#9c704b',secondaryColor:'#d9c4a2',tertiaryColor:'#f0e7d6',fontFamily:'DM Sans'}});mermaid.run({nodes:Array.from(diagrams)}).catch(()=>{});});}
  return ()=>{alive=false;};
  // oxlint-disable-next-line react/exhaustive-effect-dependencies -- re-run when the article changes
 },[content]);
 return <article ref={ref} className="prose-content" dangerouslySetInnerHTML={{__html:renderMarkdown(content)}}/>;
}
