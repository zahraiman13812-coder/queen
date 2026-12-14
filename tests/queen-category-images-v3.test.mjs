import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fixedCategories,defaultProducts} from '../src/app/lib/catalog.ts';
const expected={
  "handbags": "6bca0d819c6e398ad023742d4c79e6375a5240fd74829d10422ba59db1156ee0",
  "heels": "fab1338120491c319e42daa4aa03d6393abd0aa703e4ca79ae72b30caed88f57",
  "sneakers": "3e4cb24043c24705657c0d0d012ef6904c5292b4b2f86a65761e2cbd2ab1cfb3",
  "boots": "c73491c09b0ca45f67609bb381e4a0eed526cbbfa795e438855f3af7df4aef04",
  "ankle-boots": "b0412bcc590102c2e87f9fc7387df43e4804264541cc5c080b66d04fc1f1bff6",
  "vans": "6984e7f2bc9236381c5d685c0a5844e198919189193ee2f8e6e31aa34103f69c",
  "sandals": "e84b9829033f34d67e6b8235fa99a3411555b3f770401f4794c06e033c436ebb"
};
const read=path=>readFileSync(path,'utf8');
test('seven supplied category images are byte-identical, ordered, and included in the static manifest',()=>{
 const categories=fixedCategories();
 assert.deepEqual(categories.map(c=>c.id),Object.keys(expected));
 const manifest=JSON.parse(read('src/app/lib/static-images.generated.json'));
 for(const c of categories){
  assert.equal(c.image,`/images/categories/queen-v3-${c.id}.webp`);
  assert.ok(manifest.includes(c.image));
  assert.equal(createHash('sha256').update(readFileSync('public'+c.image)).digest('hex'),expected[c.id]);
  assert.ok(read('src/app/components/store-image.tsx').includes(`'${c.image}':[1254,1254]`));
 }
 assert.ok(defaultProducts.every(p=>p.image===`/images/categories/${p.cat}.webp`));
});
test('existing category image edits are allowed after the one-time v3 migration',()=>{
 const saved=[{id:'handbags',name:'old',image:'/images/categories/wallets.webp',active:false}];
 assert.equal(fixedCategories(saved)[0].image,saved[0].image);
 assert.equal(fixedCategories(saved)[0].active,false);
 const sql=read('db/016-queen-category-images-v3.sql');
 for(const c of fixedCategories())assert.ok(sql.includes(`('${c.id}','${c.image}')`));
 assert.match(sql,/IF NOT EXISTS/);assert.match(sql,/queen_category_images_v3_previous_content/);
 assert.doesNotMatch(sql,/DELETE FROM|TRUNCATE|DROP TABLE/i);
});
