'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {ArrowLeft,Pause,Play} from 'lucide-react';
import {useReducedMotion} from '@/components/core/use-reduced-motion';
import {collectionProgress} from '../lib/queen-motion.mjs';
import type {CatalogProduct} from '../lib/catalog';
import {isQueenDemoId} from '../lib/queen-demo.mjs';
import type {HomeCategory} from './site-content';
import {useSiteContent} from './site-content';
import StoreImage from './store-image';
import QueenFloatingBag from './queen-floating-bag';
import {useQueenAnimatedContent} from './queen-animated-content';

type Props={products:CatalogProduct[];categories:HomeCategory[]};
export default function QueenCollectionMotion({products,categories}:Props){
  const {t}=useSiteContent();
  const section=useRef<HTMLElement>(null);
  const reveal=useQueenAnimatedContent<HTMLDivElement>();
  const reduced=useReducedMotion();
  const [paused,setPaused]=useState(false);
  const actual=products.filter(p=>!p.desc.includes('تصویر و مشخصات این محصول نمایشی است.')&&!isQueenDemoId(p.id)).slice(-6).reverse();
  const items=actual.length?actual.map(p=>({id:p.id,title:p.name,image:p.image,href:`/product/${encodeURIComponent(p.id)}`})):categories.filter(c=>c.active!==false).slice(0,6).map(c=>({id:c.id,title:c.name,image:c.image,href:`/category/${encodeURIComponent(c.id)}`}));
  const rows=[items.slice(0,3),items.slice(3,6)].filter(row=>row.length);
  useEffect(()=>{
    const node=section.current;
    if(!node||paused||reduced)return;
    let visible=false,frame=0;
    const update=()=>{frame=0;if(!visible||document.hidden)return;const rect=node.getBoundingClientRect();node.style.setProperty('--queen-scroll',collectionProgress(rect.top,rect.height,window.innerHeight).toFixed(4));};
    const schedule=()=>{if(visible&&!document.hidden&&!frame)frame=window.requestAnimationFrame(update);};
    const sync=()=>{node.dataset.queenActive=String(visible&&!document.hidden);schedule();};
    const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{visible=entries.some(entry=>entry.isIntersecting);sync();}):undefined;
    if(observer)observer.observe(node);else{visible=true;sync();}
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);document.addEventListener('visibilitychange',sync);
    return()=>{observer?.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);document.removeEventListener('visibilitychange',sync);if(frame)window.cancelAnimationFrame(frame);node.dataset.queenActive='false';node.style.removeProperty('--queen-scroll');};
  },[paused,reduced]);
  return <section className="section queen-collection-motion" ref={section} data-queen-paused={paused?'true':'false'} aria-label={t('نمای متحرک کالکشن کویین')}>
    <div className="queen-motion-showcase">
      <div className="queen-motion-copy" ref={reveal} data-queen-reveal="">
        <span className="queen-motion-kicker" lang="en">QUEEN · COLLECTION</span>
        <h2>{t('کالکشن کویین از نگاهی تازه')}</h2>
        <p>{t('کیف و کفش‌های کویین را کشف کن.')}</p>
        <Link className="queen-motion-cta" href="/shop">{t('مشاهده محصولات')}<ArrowLeft size={17} aria-hidden="true"/></Link>
      </div>
      <QueenFloatingBag/>
      {!reduced&&<button type="button" className="queen-motion-pause" onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?<Play size={16}/>:<Pause size={16}/>}<span>{t(paused?'ادامه حرکت':'توقف حرکت')}</span></button>}
    </div>
    {rows.length>0&&<div className="queen-parallax-gallery" aria-label={t(actual.length?'منتخبی از محصولات':'دسته‌بندی محصولات')}>
      {rows.map((row,index)=><div className="queen-parallax-row" data-direction={index===0?'forward':'backward'} key={index}>{row.map(item=><Link className="queen-parallax-item" key={item.id} href={item.href}><span className="queen-parallax-image"><StoreImage src={item.image} alt="" sizes="(max-width: 700px) 25vw, 150px"/></span><span className="queen-parallax-title">{item.title}</span></Link>)}</div>)}
    </div>}
  </section>;
}
