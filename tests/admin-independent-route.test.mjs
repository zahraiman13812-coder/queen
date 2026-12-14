import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('dedicated admin entry does not depend on the storefront data or shell',()=>{
 const page=read('src/app/admin/page.tsx');
 assert.match(page,/<SiteContentProvider><AdminGate\/><\/SiteContentProvider>/);
 assert.match(page,/index:false,follow:false/);
 assert.doesNotMatch(page,/loadStorefront|server\/db|<StoreBody|<Store\b/);
});
test('admin shows endpoint-specific read errors and times out stalled reads',()=>{
 const gate=read('src/app/components/admin-gate.tsx');
 const api=read('src/app/lib/server-api.ts');
 assert.match(gate,/\[\/api\/store\/\$\{path\}\]/);
 assert.match(gate,/path==='admin\/session'.*cause.status===401/);
 assert.match(gate,/adminRead<.*>\('admin\/orders'\)/);
 assert.match(api,/method==='GET'&&path.startsWith\('admin\/'\)\?AbortSignal.timeout\(25000\)/);
 assert.match(api,/if\(signal\?\.aborted\)throw new StoreApiError/);
 assert.match(read('src/app/admin/error.tsx'),/error.digest/);
});
