'use client';
import {useEffect,useState} from 'react';
import {MapPin,Phone,Clock3,ArrowLeft} from 'lucide-react';
import Link from 'next/link';
import {emptyBranches,normalizeBranches,type Branch} from '../lib/queen-branches.mjs';
import {storeApi} from '../lib/server-api';
export default function QueenBranches(){
 const [branches,setBranches]=useState<Branch[]>(emptyBranches);
 useEffect(()=>{let active=true;storeApi<{branches?:Branch[]}>('contact').then(c=>{if(active)setBranches(normalizeBranches(c.branches));}).catch(()=>{});return()=>{active=false;};},[]);
 return <section className="section queen-branches" aria-labelledby="queen-branches-title"><div className="section-title"><div><span className="eyebrow">QUEEN · OUR STORES</span><h2 id="queen-branches-title">سه شعبه کویین</h2></div><Link href="/contact">ارتباط با ما <ArrowLeft size={16}/></Link></div><div className="queen-branch-grid">{branches.map((b,i)=><article className="queen-branch-card" key={i}><div className="queen-branch-icon"><MapPin size={23}/></div><span className="queen-branch-number">۰{(i+1).toLocaleString('fa-IR')}</span><h3>{b.name}</h3><p>{b.address||'نشانی پس از ثبت توسط مدیریت نمایش داده می‌شود.'}</p>{b.phone&&<p className="queen-branch-detail"><Phone size={16}/><span dir="ltr">{b.phone}</span></p>}{b.hours&&<p className="queen-branch-detail"><Clock3 size={16}/>{b.hours}</p>}{b.address&&<a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.address)}`} target="_blank" rel="noopener noreferrer">مسیریابی <ArrowLeft size={15}/></a>}</article>)}</div></section>;
}
