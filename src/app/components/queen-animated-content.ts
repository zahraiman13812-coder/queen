'use client';
import {useEffect,useRef} from 'react';
import {useReducedMotion} from '@/components/core/use-reduced-motion';

/** A progressive, once-per-mount stagger. Content is visible even before hydration. */
export function useQueenAnimatedContent<T extends HTMLElement>(enabled=true){
  const ref=useRef<T>(null);
  const reduced=useReducedMotion();
  useEffect(()=>{
    const node=ref.current;
    if(!node||!enabled||reduced||!('IntersectionObserver' in window)||node.dataset.queenRevealed==='true')return;
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        node.dataset.queenRevealed='true';
        observer.disconnect();
      }
    },{threshold:.1});
    observer.observe(node);
    return()=>observer.disconnect();
  },[enabled,reduced]);
  return ref;
}
