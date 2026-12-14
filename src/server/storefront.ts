import {visibleCatalog} from '../app/lib/category-visibility.mjs';
import {cache} from 'react';
import {readDocument} from './db';
import {cleanSiteContent,validBanners,isRecord} from './validation.mjs';
import {fixedCategories,defaultProducts,type CatalogProduct} from '../app/lib/catalog';
import type {SiteContent} from '../app/components/site-content';
import {defaultTheme,normalizeSiteTheme} from '../app/lib/site-theme';
import {type PackMap} from '../app/lib/wholesale-packs.mjs';
import {getSiteBanners} from '../app/lib/site-banners';
import {queenDemoEnabled,appendQueenDemoProducts,isQueenDemoId} from '../app/lib/queen-demo.mjs';
export const isQueenDemoMode=()=>queenDemoEnabled(process.env.QUEEN_DEMO_MODE);

const defaultContent:SiteContent={texts:{},images:{},links:{},pageTexts:{},showBenefits:true,hiddenSections:[],theme:defaultTheme};
/** Resolve legacy hero overrides before dropping obsolete navigation link fields. */
export function publicSiteContent(saved:Record<string,unknown>):SiteContent{
  const legacySource={...saved,banners:validBanners(saved.banners)?saved.banners:undefined} as Partial<SiteContent>;
  return {...defaultContent,...cleanSiteContent(saved),categoryItems:fixedCategories(Array.isArray(saved.categoryItems)?saved.categoryItems:undefined),banners:getSiteBanners(legacySource),theme:normalizeSiteTheme(isRecord(saved.theme)?saved.theme:undefined)} as SiteContent;
}
export function catalogFallback():CatalogProduct[]{return process.env.NODE_ENV==='production'?[]:defaultProducts;}
export function isDemoProduct(product:CatalogProduct){return isQueenDemoId(product.id)||product.desc.includes('تصویر و مشخصات این محصول نمایشی است.');}
export const loadStorefront=cache(async()=>{
  // Keep the existing content and real products; the extra display-only cards never write to Neon.
  if(isQueenDemoMode()){
    const [products,saved]=await Promise.all([
      readDocument<CatalogProduct[]>('catalog',[]).catch(()=>[] as CatalogProduct[]),
      readDocument<Record<string,unknown>>('content',{}).catch(()=>({} as Record<string,unknown>)),
    ]);
    const content=publicSiteContent(saved);
    return {products:visibleCatalog(appendQueenDemoProducts(products),Array.isArray(saved.categoryItems)?saved.categoryItems:[]),content,categories:fixedCategories(content.categoryItems),packs:{} as PackMap,available:true};
  }
  try{
    const [products,saved]=await Promise.all([
      readDocument<CatalogProduct[]>('catalog',catalogFallback()),
      readDocument<Record<string,unknown>>('content',{}),
    ]);
    const content=publicSiteContent(saved);
    const allCategories=fixedCategories(content.categoryItems);
    const categories=allCategories;
    const publishedProducts=visibleCatalog(products,Array.isArray(saved.categoryItems)?saved.categoryItems:[]);
    const packs:PackMap={};
    return {products:publishedProducts,content,categories,packs,available:true};
  }catch{
    return {products:catalogFallback(),content:defaultContent,packs:{} as PackMap,categories:fixedCategories(),available:false};
  }
});

export function siteOrigin():URL|undefined{
  try{
    const configured=process.env.SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`:undefined);
    if(!configured)return;
    const url=new URL(configured);
    if(!['http:','https:'].includes(url.protocol)||url.username||url.password)return;
    return new URL(url.origin);
  }catch{return;}
}

export const publicTitles:Record<string,string>={shop:'فروشگاه',about:'درباره ما',contact:'تماس با ما',faq:'سوالات متداول',shipping:'ارسال سفارش',returns:'بازگشت کالا',privacy:'حریم خصوصی',terms:'شرایط استفاده','size-guide':'راهنمای سایز'};
export const privateTitles:Record<string,string>={tracking:'پیگیری سفارش',admin:'مدیریت محصولات',compare:'مقایسه محصولات',cart:'سبد خرید',checkout:'تکمیل سفارش',account:'حساب کاربری',favorites:'علاقه‌مندی‌ها',login:'ورود',register:'عضویت',user:'حساب کاربری',search:'جستجوی محصولات'};
export const isPublicRoute=(route:string)=>Object.prototype.hasOwnProperty.call(publicTitles,route);
export function recognizedRoute(slug:string[],snapshot:Awaited<ReturnType<typeof loadStorefront>>){
  if(slug.length===0)return true;
  const [route,sub]=slug;
  if(slug.length===1)return isPublicRoute(route)||Object.prototype.hasOwnProperty.call(privateTitles,route);
  if(slug.length!==2)return false;
  if(route==='account')return ['profile','orders','addresses','measurements'].includes(sub);
  if(route==='product')return !snapshot.available||snapshot.products.some(product=>product.id===sub);
  if(route==='wholesale')return false;
  if(route==='category')return snapshot.categories.some(category=>category.id===sub);
  return false;
}
