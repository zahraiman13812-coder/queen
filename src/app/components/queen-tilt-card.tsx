'use client';
import type {ComponentProps,PointerEvent} from 'react';
import {AnimatedCard} from '@/components/core/animated-box';
import {productTilt,tiltTransform} from '../lib/queen-motion.mjs';

function reset(card:HTMLElement){
  card.style.removeProperty('--queen-tilt-x');
  card.style.removeProperty('--queen-tilt-y');
}
function onPointerMove(event:PointerEvent<HTMLElement>){
  const card=event.currentTarget;
  // The actual product link, menu and purchase controls remain native controls.
  if(event.pointerType!=='mouse'||!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches||card.matches(':focus-within')||card.querySelector('details[open]')||(event.target instanceof Element&&event.target.closest('button,summary,.product-delivery,.product-card-tools'))){reset(card);return;}
  const {x,y}=productTilt(event.clientX,event.clientY,card.getBoundingClientRect());
  card.style.setProperty('--queen-tilt-x',`${x.toFixed(2)}deg`);
  card.style.setProperty('--queen-tilt-y',`${y.toFixed(2)}deg`);
}

type Props=ComponentProps<typeof AnimatedCard>;
export default function QueenTiltCard(props:Props){
  return <AnimatedCard {...props} data-queen-tilt="" transformTemplate={(_,generated)=>tiltTransform(generated)} onPointerMove={onPointerMove} onPointerLeave={event=>reset(event.currentTarget)} onPointerCancel={event=>reset(event.currentTarget)} onPointerDownCapture={event=>reset(event.currentTarget)} onFocusCapture={event=>reset(event.currentTarget)}/>;
}
