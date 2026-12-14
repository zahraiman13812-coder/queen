import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {cats,fixedCategories,shoeCategories} from '../src/app/lib/catalog.ts';
import {getSiteBanners,getArrivalPromoBanners} from '../src/app/lib/site-banners.ts';
const read=path=>readFileSync(path,'utf8');

test('exactly seven Queen categories in the requested order, even with old saved content',()=>{
 assert.deepEqual(cats.map(c=>c[1]),['کیف','کفش','کتونی','بوت','نیم بوت','ونس','صندل']);
 const result=fixedCategories([{id:'handbags',name:'old',image:'/images/categories/wallets.webp',active:false},{id:'obsolete',image:'/images/categories/kat.webp'}]);
 assert.equal(result.length,7);assert.equal(result[0].name,'کیف');assert.equal(result[0].image,'/images/categories/wallets.webp');
 assert.equal(result[0].active,false);assert.ok(result.slice(1).every(c=>c.active));assert.ok(!result.some(c=>c.id==='obsolete'));
 assert.ok(shoeCategories.includes('ankle-boots')&&shoeCategories.includes('vans'));
});
test('the three uploaded banner files are byte-identical and are the only default slides',()=>{
 const expected={"images/banners/hero-clothing-accessories.webp": "f8fafd770ed42f0d6e5f60218d2c2c8c941bb3897717c7a191ae2da204fad008", "images/banners/hero-your-style.webp": "50569b8d8dc0bf308a9845a17737a175173d8e937f516497f5e4ffe151cc8c46", "images/banners/hero-always-chic.webp": "472f8295a032ee69a8d5f9c3b0163f415f1e51ed4ff1559423b523462cf61037"};
 const banners=getSiteBanners({});assert.equal(banners.length,3);assert.equal(getArrivalPromoBanners({}).length,0);
 for(const banner of banners){const path=banner.desktopImage.slice(1);assert.equal(banner.mobileImage,banner.desktopImage);assert.equal(createHash('sha256').update(readFileSync('public/'+path)).digest('hex'),expected[path]);}
 const css=read('src/app/queen-theme.css');assert.match(css,/aspect-ratio:2048\/728/);assert.match(css,/repeat\(7,minmax\(0,1fr\)\)/);assert.match(css,/repeat\(4,minmax\(0,1fr\)\)/);
});
test('removed homepage modules, account styles and wholesale navigation do not reappear',()=>{
 const store=read('src/app/store.tsx');assert.doesNotMatch(store,/<QueenBranches|<StyleBuilder|category-arrow|wholesale-home|brand-strip|\/account\/styles|href=\{footerHref\('\/wholesale'\)\}/);
 assert.match(store,/queen-category-grid/);assert.match(store,/HomeSocialLinks/);
 const api=read('src/app/api/store/wholesale-requests/route.ts');assert.match(api,/status:410/);
 const migration=read('db/015-queen-layout-v2.sql');assert.match(migration,/queen_layout_v2_previous_content/);assert.match(migration,/IF NOT EXISTS/);assert.doesNotMatch(migration,/DELETE FROM|TRUNCATE|DROP TABLE/i);
});
