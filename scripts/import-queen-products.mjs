import pg from 'pg';
import sharp from 'sharp';
import {randomUUID,createHash} from 'node:crypto';
import {databaseUrl,databaseErrorHint} from './load-env.mjs';
import {readFile} from 'node:fs/promises';
const base='https://kifkafshqueen1.ir/shop-resources/jgHRzUTlDk/product-images/';
const rows=[
{id:'queen-source-120',name:'کانورس ساقدار',price:4380000,desc:'کتونی ساقدار کانورس؛ سایزهای ۳۷ تا ۴۰.',colors:['مشکی'],sizes:['۳۷','۳۸','۳۹','۴۰'],files:['1797164713_1000973687.jpg','1797164721_1937220348.jpg','1797164745_4301868387.jpg','1797164757_5969086568.jpg']},
{id:'queen-source-12',name:'جردن ۱ صورتی',price:5380000,desc:'کتونی ساقدار صورتی با آستر توری، زیره نرم و قالب استاندارد.',colors:['صورتی'],sizes:['۳۸٫۵','۳۹٫۵','۴۰٫۵','۴۱٫۵'],files:['1794744840_5139137423.jpg','1794744840_6671113933.jpg','1794744892_5409826517.png','1794744882_558155209.jpg']},
{id:'queen-source-42',name:'جردن شیکاگو',price:2980000,previousPrice:4180000,desc:'کتونی ساقدار با رویه چرم صنعتی، ساق ۱۰ سانتی‌متری، لژ ۳ سانتی‌متری و قالب استاندارد.',colors:['سفید آبی','سفید مشکی'],sizes:['۳۷','۳۸','۳۹','۴۰'],files:['1795292593_4143373625.jpg','1795292593_5134438358.jpg','1795292593_6892865686.jpg','1795292603_7461277215.jpg','1795292751_6620900375.jpg','1795292617_2983277090.jpg','1795292768_7272727624.jpg']}
];
let pool,client;
try {
 if(!process.argv.includes('--apply')){console.log('Preview only: 3 products, 15 photos, zero stock. Run with --apply to import.');for(const r of rows)console.log(r.name,r.price,r.sizes.join(', '),r.colors.join(', '));process.exit(0);}
 pool=new pg.Pool({connectionString:databaseUrl(),connectionTimeoutMillis:15000});
 const existing=(await pool.query("SELECT value FROM shop_documents WHERE key='catalog'")).rows[0]?.value??[];
 if(!Array.isArray(existing))throw Error('Invalid catalog');
 const pending=rows.filter(r=>!existing.some(p=>p.id===r.id));
 const prepared=[];
 for(const row of pending){const photos=[];for(const file of row.files){let source;try{source=await readFile(new URL('../queen-import-photos/'+file,import.meta.url));}catch{const response=await fetch(base+file+'?rs=fit&size=512x512',{signal:AbortSignal.timeout(30000),redirect:'error'});if(!response.ok)throw Error('Photo download failed: '+file);source=Buffer.from(await response.arrayBuffer());}if(source.length>4194304)throw Error('Photo too large: '+file);const pipeline=sharp(source,{limitInputPixels:24000000,failOn:'warning'});const metadata=await pipeline.metadata();if(!['jpeg','png','webp'].includes(metadata.format)||(metadata.pages??1)>1)throw Error('Invalid photo: '+file);const {data,info}=await pipeline.rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).webp({quality:88}).toBuffer({resolveWithObject:true});if(data.length>4194304)throw Error('Processed photo too large');photos.push({file,data,info});console.log('Prepared:',file);}prepared.push({row,photos});}
 client=await pool.connect();await client.query('BEGIN');await client.query("SELECT pg_advisory_xact_lock(hashtext('diba-catalog-categories'))");await client.query("INSERT INTO shop_documents(key,value) VALUES('catalog','[]'::jsonb) ON CONFLICT(key) DO NOTHING");const current=(await client.query("SELECT value FROM shop_documents WHERE key='catalog' FOR UPDATE")).rows[0].value;if(!Array.isArray(current)||current.length+prepared.length>2000)throw Error('Invalid catalog or capacity exceeded');let added=0;
 for(const {row,photos} of prepared){if(current.some(p=>p.id===row.id))continue;const paths=[];for(const {file,data,info} of photos){const id=randomUUID();await client.query('INSERT INTO shop_media(id,name,mime_type,width,height,size,digest,data) VALUES($1,$2,$3,$4,$5,$6,$7,$8)',[id,file,'image/webp',info.width,info.height,data.length,createHash('sha256').update(data).digest('hex'),data]);paths.push('/api/media/'+id);}const {files,colors,sizes,...product}=row;current.push({...product,cat:'sneakers',old:false,image:paths[0],images:paths.slice(1),measurements:[],sizeChart:sizes.map(size=>({size,limits:{}}))});for(const size of sizes)for(const color of colors)await client.query('INSERT INTO shop_inventory(product_id,size,color,quantity) VALUES($1,$2,$3,0) ON CONFLICT DO NOTHING',[row.id,size,color]);added++;}
 await client.query("UPDATE shop_documents SET value=$1::jsonb,updated_at=now() WHERE key='catalog'",[JSON.stringify(current)]);await client.query('COMMIT');console.log('Imported:',added,'products. Existing records preserved. Set actual stock in admin.');
}catch(error){if(client)await client.query('ROLLBACK').catch(()=>{});console.error('Import failed:', /^(Photo |Invalid photo|Processed photo|Invalid catalog)/.test(error.message??'')?error.message:databaseErrorHint(error));process.exitCode=1;}finally{client?.release();await pool?.end();}
