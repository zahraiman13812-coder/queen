// A temporary, display-only catalog. Never write these products to the database.
const prefix='queen-demo-only-';
const sampleDescription='تصویر و مشخصات این محصول نمایشی است.';
const records=[
 {id:'cognac-tote',cat:'handbags',name:'کیف دستی کاراملی کویین',price:2490000,old:true,previousPrice:2890000,desc:'کیف دستی با رنگ کاراملی و جزئیات طلایی؛ الهام‌گرفته از کالکشن کویین.'},
 {id:'quilted-bag',cat:'handbags',name:'کیف دوشی زنجیردار شکلاتی',price:2190000,old:false,desc:'کیف دوشی با طرح دوخت لوزی، زنجیر طلایی و نشان Q.'},
 {id:'classic-heels',cat:'heels',name:'کفش مجلسی کلاسیک کرم',price:1890000,old:true,previousPrice:2390000,desc:'کفش نوک‌تیز کرم با پاشنه بلند، مناسب نمایش کالکشن مجلسی.'},
 {id:'brown-loafers',cat:'heels',name:'کفش لوفر قهوه‌ای کلاسیک',price:1690000,old:false,desc:'کفش لوفر قهوه‌ای با جزئیات طلایی، الهام‌گرفته از کالکشن کلاسیک.'},
 {id:'strappy-sandals',cat:'sandals',name:'صندل پاشنه‌دار عسلی',price:1590000,old:true,previousPrice:1990000,desc:'صندل بنددار عسلی با پاشنه پهن و سگک طلایی.'},
];
export const queenDemoProducts=records.map(record=>({...record,id:prefix+record.id,image:`/images/demo/${record.id}.webp`,desc:`${record.desc} ${sampleDescription} قیمت نیز آزمایشی است.`,measurements:[]}));
export function isQueenDemoId(id){return typeof id==='string'&&id.startsWith(prefix);}
// This demo package is ON by default. Set QUEEN_DEMO_MODE=false to restore the normal catalog.
export function queenDemoEnabled(value){return value!=='false';}
