import {inventorySizes} from './variants.mjs';
export const cats=[
  ["handbags", "کیف دستی", "handbags.webp"],
  ["shoulder-bags", "کیف دوشی", "shoulder-bags.webp"],
  ["crossbody-bags", "کیف کراس‌بادی", "crossbody-bags.webp"],
  ["backpacks", "کوله‌پشتی", "backpacks.webp"],
  ["wallets", "کیف پول", "wallets.webp"],
  ["sneakers", "کتانی", "sneakers.webp"],
  ["heels", "کفش مجلسی", "heels.webp"],
  ["flats", "کفش تخت", "flats.webp"],
  ["boots", "بوت و نیم‌بوت", "boots.webp"],
  ["sandals", "صندل", "sandals.webp"],
] as const;
export const measurementLabels={height:'قد',bust:'دور سینه',chestWidth:'عرض سینه',waist:'دور کمر',hip:'دور باسن',thigh:'دور ران',foot:'طول پا'} as const;
export type Measurement=keyof typeof measurementLabels;
export type SizeRow={size:string;limits:Partial<Record<Measurement,number>>};
export type CatalogProduct={id:string;cat:string;name:string;image:string;price:number;old:boolean;desc:string;previousPrice?:number;images?:string[];fabric?:string;care?:string;modelDetails?:string;modelHeight?:string;modelSize?:string;video?:string;measurements?:Measurement[];sizeChart?:SizeRow[]};
export const shoeCategories=['sneakers','heels','flats','boots','sandals'];
export function defaultFields(cat:string):Measurement[]{return shoeCategories.includes(cat)?['foot']:[];}
export function fieldsFor(p:CatalogProduct){return p.measurements??defaultFields(p.cat);}
export function chartFor(p:CatalogProduct):SizeRow[]{
  if(p.sizeChart)return p.sizeChart;
  // Shoe sizes vary by model. Do not invent measurements for a real product.
  return [];
}
export function editorChartFor(p:CatalogProduct):SizeRow[]{
 const rows=Array.from({length:15},(_,i)=>({size:(34+i).toLocaleString('fa-IR',{useGrouping:false}),limits:{}} as SizeRow));
 const saved=chartFor(p);
 return [...rows.map(row=>saved.find(s=>s.size===row.size)??row),...saved.filter(row=>!rows.some(s=>s.size===row.size))];
}
export function sizesForInventory(p:CatalogProduct){return [...new Set([...inventorySizes,...chartFor(p).map(row=>row.size)])];}
export const defaultProducts:CatalogProduct[]=cats.flatMap((c,i)=>[0,1].map(v=>({
  id:`${c[0]}-${v+1}`,
  cat:c[0],
  name:`${c[1]} ${v?'مدل کلاسیک':'مدل ویژه کویین'}`,
  image:`/images/categories/${c[2]}`,
  price:(i<3?2490000:1190000)+v*350000+(i+1)*30000,
  old:v===0,
  desc:'طراحی شیک و کاربردی برای استایل روزمره و رسمی. تصویر و مشخصات این محصول نمایشی است.',
})));
