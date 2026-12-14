import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {queenDemoProducts,queenDemoEnabled,isQueenDemoId} from '../src/app/lib/queen-demo.mjs';
import {validProduct} from '../src/app/lib/catalog-tools.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('exactly five valid unique sample products with bundled pictures and clear pricing labels',()=>{
 assert.equal(queenDemoProducts.length,5);
 assert.equal(new Set(queenDemoProducts.map(p=>p.id)).size,5);
 assert.equal(new Set(queenDemoProducts.map(p=>p.image)).size,5);
 const manifest=JSON.parse(read('src/app/lib/static-images.generated.json'));
 for(const product of queenDemoProducts){
  assert.ok(validProduct(product,['handbags','heels','sneakers','boots','ankle-boots','vans','sandals']));
  assert.ok(isQueenDemoId(product.id));
  assert.ok(product.desc.includes('نمایشی'));
  assert.ok(manifest.includes(product.image));
  const bytes=readFileSync(new URL('../public'+product.image,import.meta.url));
  assert.equal(bytes.subarray(0,4).toString(),'RIFF');assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  if(product.previousPrice)assert.ok(product.previousPrice>product.price);
 }
 assert.equal(queenDemoProducts.filter(p=>p.old).length,3);
});
test('demo can be disabled without data writes or editing the real admin catalog',()=>{
 assert.equal(queenDemoEnabled(undefined),true);
 assert.equal(queenDemoEnabled('true'),true);
 assert.equal(queenDemoEnabled('false'),false);
 assert.equal(isQueenDemoId('custom-real-product'),false);
 const store=read('src/server/storefront.ts'),api=read('src/app/api/store/[...action]/route.ts');
 assert.ok(store.indexOf('if(isQueenDemoMode())return {products:queenDemoProducts')<store.indexOf("readDocument<CatalogProduct[]>('catalog'"));
 assert.match(api,/if\(get&&action==='catalog'\)return ok\(isQueenDemoMode\(\)\?queenDemoProducts:await publishedCatalog\(\)\)/);
 assert.match(api,/if\(action==='admin\/catalog'&&get\)return ok\(await catalog\(\)\)/);
 assert.match(api,/if\(get&&action==='stock'\)\{if\(isQueenDemoMode\(\)\)return ok\(\[\]\)/);
});
test('demo-only products cannot enter checkout; cards and quick view remain display-only',()=>{
 assert.match(read('src/server/pricing.ts'),/if\(isQueenDemoId\(item.id\)\)throw new RequestProblem/);
 const store=read('src/app/store.tsx');
 assert.match(store,/if\(items.some\(item=>isQueenDemoId\(item.id\)\)\)/);
 assert.match(store,/isQueenDemoId\(x.id\)\?0:isWholesaleItem/);
 assert.match(store,/isQueenDemoId\(x.id\)\?<div className="product-card-purchase queen-demo-card"/);
 assert.match(store,/!demoCatalog&&settings.arrivalsMode==='manual'/);
 assert.match(read('src/app/components/shopping-tools.tsx'),/isQueenDemoId\(product.id\)\?<p className="queen-demo-label"/);
 assert.match(read('src/app/components/queen-collection-motion.tsx'),/\|\|isQueenDemoId\(p.id\)/);
});
test('demo mode does not advertise fictitious inventory to search engines',()=>{
 assert.match(read('src/app/[[...slug]]/page.tsx'),/const indexable=!isQueenDemoMode\(\)/);
 assert.match(read('src/app/sitemap.ts'),/if\(!base\|\|isQueenDemoMode\(\)\)return \[\]/);
 assert.match(read('src/server/storefront.ts'),/isQueenDemoId\(product.id\)\|\|product.desc.includes/);
});
