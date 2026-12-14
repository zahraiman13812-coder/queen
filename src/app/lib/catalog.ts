import {inventorySizes} from './variants.mjs';
import {isSafeImageSource} from './catalog-tools.mjs';
export const cats=[
  ["handbags", "کیف", "queen-v3-handbags.webp"],
  ["heels", "کفش", "queen-v3-heels.webp"],
  ["sneakers", "کتونی", "queen-v3-sneakers.webp"],
  ["boots", "بوت", "queen-v3-boots.webp"],
  ["ankle-boots", "نیم بوت", "queen-v3-ankle-boots.webp"],
  ["vans", "ونس", "queen-v3-vans.webp"],
  ["sandals", "صندل", "queen-v3-sandals.webp"],
] as const;

// Keep the seven categories in the shop's requested order; their images and product visibility are editable.
export type QueenCategory={id:string;name:string;image:string;active:boolean};
export function fixedCategories(saved?:readonly {id:string;image:string;active?:boolean}[]):QueenCategory[]{
  return cats.map(([id,name,file])=>{const previous=Array.isArray(saved)?saved.find(row=>row?.id===id):undefined;const image=previous?.image;return {id,name,image:isSafeImageSource(image)?image!:`/images/categories/${file}`,active:previous?.active!==false};});
}
export const measurementLabels={height:'قد',bust:'دور سینه',chestWidth:'عرض سینه',waist:'دور کمر',hip:'دور باسن',thigh:'دور ران',foot:'طول پا'} as const;
export type Measurement=keyof typeof measurementLabels;
export type SizeRow={size:string;limits:Partial<Record<Measurement,number>>};
export type CatalogProduct={id:string;cat:string;name:string;image:string;price:number;old:boolean;desc:string;previousPrice?:number;images?:string[];fabric?:string;care?:string;modelDetails?:string;modelHeight?:string;modelSize?:string;video?:string;measurements?:Measurement[];sizeChart?:SizeRow[]};
export const shoeCategories=['sneakers','heels','flats','boots','ankle-boots','vans','sandals'];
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
  image:`/images/categories/${c[0]}.webp`,
  price:(i<3?2490000:1190000)+v*350000+(i+1)*30000,
  old:v===0,
  desc:'طراحی شیک و کاربردی برای استایل روزمره و رسمی. تصویر و مشخصات این محصول نمایشی است.',
})));
