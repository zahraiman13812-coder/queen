// A temporary, display-only catalog. Never write these products to the database.
const prefix='queen-demo-only-';
const records=[
 {id:'cognac-tote',cat:'handbags',name:'کیف دستی کاراملی کویین',price:2490000,old:true,previousPrice:2890000,desc:'کیف دستی کاراملی با دسته‌های بلند و جزئیات طلایی.'},
 {id:'quilted-bag',cat:'handbags',name:'کیف دوشی زنجیردار شکلاتی',price:2190000,old:false,desc:'کیف دوشی با طرح دوخت لوزی، زنجیر طلایی و نشان Q.'},
 {id:'classic-heels',cat:'heels',name:'کفش مجلسی کلاسیک کرم',price:1890000,old:true,previousPrice:2390000,desc:'کفش نوک‌تیز کرم با پاشنه بلند و طراحی کلاسیک.'},
 {id:'brown-loafers',cat:'heels',name:'کفش لوفر قهوه‌ای کلاسیک',price:1690000,old:false,desc:'کفش لوفر قهوه‌ای با جزئیات طلایی و طراحی کلاسیک.'},
 {id:'strappy-sandals',cat:'sandals',name:'صندل پاشنه‌دار عسلی',price:1590000,old:true,previousPrice:1990000,desc:'صندل بنددار عسلی با پاشنه پهن و سگک طلایی.'},
];
export const queenDemoProducts=records.map(record=>({...record,id:prefix+record.id,image:`/images/demo/${record.id}.webp`,measurements:[]}));
export function isQueenDemoId(id){return typeof id==='string'&&id.startsWith(prefix);}
// Append display-only items without replacing the real catalog.
export function appendQueenDemoProducts(products){
 const ids=new Set(products.map(product=>product.id));
 return [...products,...queenDemoProducts.filter(product=>!ids.has(product.id))];
}
// Set QUEEN_DEMO_MODE=false to stop showing these five extra items.
export function queenDemoEnabled(value){return value!=='false';}
