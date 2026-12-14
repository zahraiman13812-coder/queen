/** Bounded, dependency-free motion calculations used by the storefront. */
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
export function productTilt(clientX,clientY,rect){
  if(![clientX,clientY,rect.left,rect.top,rect.width,rect.height].every(Number.isFinite)||rect.width<=0||rect.height<=0)return {x:0,y:0};
  const x=clamp((clientX-rect.left)/rect.width-.5,-.5,.5);
  const y=clamp((clientY-rect.top)/rect.height-.5,-.5,.5);
  return {x:-y*12,y:x*16};
}
export function collectionProgress(top,height,viewportHeight){
  if(![top,height,viewportHeight].every(Number.isFinite)||height<=0||viewportHeight<=0)return 0;
  return clamp(1-2*(top+height/2)/viewportHeight,-1,1);
}
/** Keep Motion's own entrance transform; the CSS angles are a separate layer. */
export function tiltTransform(generated){
  return `perspective(1100px) ${generated==='none'?'':generated} rotateX(var(--queen-tilt-x, 0deg)) rotateY(var(--queen-tilt-y, 0deg))`;
}
