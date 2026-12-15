import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {productTilt,collectionProgress,tiltTransform} from '../src/app/lib/queen-motion.mjs';
import {fixedCategories} from '../src/app/lib/catalog.ts';
import {validSiteContent,cleanSiteContent} from '../src/server/validation.mjs';
const read=path=>readFileSync(path,'utf8');

test('product pointer angles are centered, bounded and safe for invalid or zero-size rectangles',()=>{
 const rect={left:100,top:200,width:200,height:300};
 assert.deepEqual(productTilt(200,350,rect),{x:-0,y:0});
 assert.deepEqual(productTilt(100,200,rect),{x:6,y:-8});
 assert.deepEqual(productTilt(1000,1000,rect),{x:-6,y:8});
 assert.deepEqual(productTilt(0,0,{...rect,width:0}),{x:0,y:0});
 assert.deepEqual(productTilt(NaN,0,rect),{x:0,y:0});
 assert.match(tiltTransform('scale(0.8)'),/perspective\(1100px\) scale\(0.8\).*rotateX.*rotateY/);
 assert.doesNotMatch(tiltTransform('none'),/ none /);
});
test('scroll progress remains finite, normalized and bounded',()=>{
 assert.equal(collectionProgress(300,200,800),0);
 assert.equal(collectionProgress(-500,200,800),1);
 assert.equal(collectionProgress(1000,200,800),-1);
 assert.equal(collectionProgress(0,0,800),0);
 assert.equal(collectionProgress(Infinity,100,800),0);
});
test('3D card uses existing animated article and keeps product buying controls, native navigation and mouse-only tilt',()=>{
 const source=read('src/app/store.tsx'),card=read('src/app/components/queen-tilt-card.tsx');
 assert.match(source,/<QueenTiltCard className="product reference-product" key=\{x.id\}/);
 assert.match(source,/<CartPurchaseControl compact productName=\{x.name\}/);
 assert.match(card,/return <AnimatedCard/);
 assert.match(card,/pointerType!=='mouse'/);
 assert.match(card,/prefers-reduced-motion: no-preference/);
 assert.match(card,/:focus-within/);
 assert.match(card,/details\[open\]/);
 assert.match(card,/onPointerCancel=/);
 assert.match(card,/onFocusCapture=/);
 assert.doesNotMatch(card,/preventDefault|setPointerCapture|setState/);
});
test('collection always uses category artwork, preserves banners and supports stopping motion',()=>{
 const source=read('src/app/store.tsx'),collection=read('src/app/components/queen-collection-motion.tsx'),css=read('src/app/queen-motion.css');
 assert.match(source,/visible\('queenMotion'\)&&<QueenCollectionMotion products=\{products\} categories=\{homeCategories\}/);
 assert.match(source,/activeBanner.desktopImage/);
 assert.doesNotMatch(collection,/products\.filter|products\.map|\/product\//);
 assert.match(collection,/categories.filter\(c=>c.active!==false\)/);
 assert.match(collection,/\/category\/\$\{encodeURIComponent\(c.id\)\}/);
 assert.match(collection,/data-direction=\{index%2===0\?'forward':'backward'\}/);
 assert.match(collection,/aria-pressed=\{paused\}/);
 assert.match(collection,/document.hidden/);
 assert.match(collection,/cancelAnimationFrame/);
 assert.match(collection,/removeEventListener\('scroll'/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/data-queen-active='true'/);
 assert.doesNotMatch(collection,/https?:\/\/|Moonbeam|Aceternity UI/);
});
test('collection has an independent admin visibility toggle, with no database schema change',()=>{
 const data={texts:{},images:{},links:{},hiddenSections:['queenMotion'],showBenefits:true};
 assert.equal(validSiteContent(data),true);
 assert.deepEqual(cleanSiteContent(data).hiddenSections,['queenMotion']);
 assert.match(read('src/app/components/admin-workspace.tsx'),/\['queenMotion','نمای متحرک کالکشن'\]/);
 assert.match(read('src/app/lib/text-pages.ts'),/کالکشن کویین از نگاهی تازه/);
});
test('stagger is progressive enhancement, disconnects when revealed, and preserves visible content with reduced motion',()=>{
 const content=read('src/app/components/queen-animated-content.ts'),css=read('src/app/queen-motion.css');
 assert.match(content,/useReducedMotion/);
 assert.match(content,/IntersectionObserver/);
 assert.match(content,/observer.disconnect\(\)/);
 assert.match(css,/\[data-queen-reveal\]\[data-queen-revealed='true'\]/);
 assert.match(css,/animation-delay:\.08s/);
 assert.match(css,/queen-content-in \.8s/);
});

 test('only the standalone category row above the floating bag is removed; the collection remains intact',()=>{
 const store=read('src/app/store.tsx'),collection=read('src/app/components/queen-collection-motion.tsx');
 assert.doesNotMatch(store,/categories-section|queen-category-grid|visible\('categories'\)/);
 assert.match(store,/<\/section>}\{visible\('queenMotion'\)&&<QueenCollectionMotion products=\{products\} categories=\{homeCategories\}\/>}/);
 assert.match(collection,/<QueenFloatingBag\/>/);
 assert.match(collection,/queen-parallax-gallery/);
 assert.match(collection,/categories.filter\(c=>c.active!==false\)/);
 assert.ok(collection.indexOf('<QueenFloatingBag/>')<collection.indexOf('className="queen-parallax-gallery"'));
});

test('all seven active categories retain the image selected by the administrator, including media uploads',()=>{
 const customImage='/api/media/12345678-1234-1234-1234-123456789abc';
 const categories=fixedCategories([{id:'sneakers',image:customImage,active:true}]);
 assert.equal(categories.length,7);
 assert.equal(categories.find(c=>c.id==='sneakers').image,customImage);
 const content={texts:{},images:{},links:{},hiddenSections:[],showBenefits:true,categoryItems:categories};
 assert.equal(validSiteContent(content),true);
 assert.deepEqual(cleanSiteContent(content).categoryItems,categories);
 const collection=read('src/app/components/queen-collection-motion.tsx');
 assert.match(collection,/categories\.filter\(c=>c\.active!==false\)\.map\(c=>\(\{id:c\.id,title:c\.name,image:c\.image,href:/);
 assert.match(collection,/Math\.ceil\(items\.length\/3\)/);
 assert.match(collection,/items\.slice\(index\*3,index\*3\+3\)/);
 assert.match(collection,/<StoreImage src=\{item\.image\} alt="" resolveOverrides=\{false\}/);
 assert.doesNotMatch(collection,/\.slice\(0,6\)|isQueenDemoId|products\.filter/);
 const admin=read('src/app/components/admin-workspace.tsx');
 assert.match(admin,/categoryItems:fixedCategories\(current\.categoryItems\)\.map\(item=>item\.id===category\.id\?\{\.\.\.item,image:value\}:item\)/);
 assert.match(read('src/app/store.tsx'),/homeCategories:HomeCategory\[\]=fixedCategories\(settings\.categoryItems\)/);
});
